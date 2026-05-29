"""Demo seed / reset for the landing page (REMOVABLE FEATURE).

To remove this feature entirely, delete these 3 things:
  1. this file (app/api/v1/demo.py)
  2. the `from app.api.v1 import demo` import + include_router line in app/api/main.py
  3. the `enable_demo_mode` field in app/core/config.py (optional)

All demo rows carry a "DEMO - " title prefix, so reset deletes only seeded
data and cannot touch real reviews. Gated on settings.enable_demo_mode.
"""

from __future__ import annotations

from dataclasses import asdict, dataclass

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import settings
from app.core.database import get_db
from app.models.contract_review import ClauseFinding, ContractReview

router = APIRouter()

DEMO_PREFIX = "DEMO - "


@dataclass
class DemoStatus:
    enabled: bool
    seeded: bool
    counts: dict[str, int]
    credentials: None = None


# Realistic sample contract reviews with varied risk levels.
DEMO_REVIEWS: list[dict] = [
    {
        "title": f"{DEMO_PREFIX}SaaS Master Subscription Agreement",
        "contract_text": (
            "This Master Subscription Agreement governs Customer's use of the "
            "Provider's cloud platform, including auto-renewal, fees, uptime SLAs, "
            "and limitation of liability provisions."
        ),
        "risk_score": 72,
        "status": "completed",
        "findings": [
            {
                "clause_type": "Auto-Renewal",
                "risk_level": "high",
                "clause_text": "The subscription term automatically renews for successive 12-month periods unless cancelled 90 days prior to renewal.",
                "recommendation": "Negotiate the cancellation notice window down to 30 days and add a renewal reminder obligation.",
            },
            {
                "clause_type": "Limitation of Liability",
                "risk_level": "critical",
                "clause_text": "Provider's total liability is capped at fees paid in the prior 3 months, with all consequential damages excluded.",
                "recommendation": "Push for a 12-month fee cap and carve-outs for data breach and IP indemnity.",
            },
            {
                "clause_type": "Service Levels",
                "risk_level": "medium",
                "clause_text": "Provider targets 99.5% monthly uptime; service credits are the sole remedy.",
                "recommendation": "Request 99.9% uptime and a termination right for chronic SLA failures.",
            },
        ],
    },
    {
        "title": f"{DEMO_PREFIX}Mutual Non-Disclosure Agreement",
        "contract_text": (
            "Mutual NDA covering the exchange of confidential information for the "
            "purpose of evaluating a potential commercial partnership."
        ),
        "risk_score": 18,
        "status": "completed",
        "findings": [
            {
                "clause_type": "Confidentiality Term",
                "risk_level": "low",
                "clause_text": "Confidentiality obligations survive for 3 years following termination of the agreement.",
                "recommendation": "Standard and acceptable for most evaluations.",
            },
            {
                "clause_type": "Governing Law",
                "risk_level": "low",
                "clause_text": "This agreement is governed by the laws of the State of Delaware.",
                "recommendation": "No action required.",
            },
        ],
    },
    {
        "title": f"{DEMO_PREFIX}Independent Contractor Services Agreement",
        "contract_text": (
            "Agreement engaging an independent contractor to provide software "
            "development services, including IP assignment and indemnification terms."
        ),
        "risk_score": 45,
        "status": "completed",
        "findings": [
            {
                "clause_type": "Intellectual Property",
                "risk_level": "medium",
                "clause_text": "All work product is assigned to the Company, but pre-existing contractor IP is not clearly carved out.",
                "recommendation": "Add an explicit background-IP carve-out and a license grant for any embedded contractor tools.",
            },
            {
                "clause_type": "Indemnification",
                "risk_level": "high",
                "clause_text": "Contractor shall indemnify the Company for any and all claims arising from the services, uncapped.",
                "recommendation": "Cap indemnification at fees paid and limit to claims arising from contractor negligence or IP infringement.",
            },
            {
                "clause_type": "Termination",
                "risk_level": "low",
                "clause_text": "Either party may terminate for convenience with 14 days' written notice.",
                "recommendation": "Reasonable; no change needed.",
            },
        ],
    },
]


async def _counts(db: AsyncSession) -> dict[str, int]:
    reviews = (
        await db.execute(
            select(ContractReview.id).where(ContractReview.title.like(f"{DEMO_PREFIX}%"))
        )
    ).all()
    review_ids = [r[0] for r in reviews]
    findings = 0
    if review_ids:
        findings = len(
            (
                await db.execute(
                    select(ClauseFinding.id).where(
                        ClauseFinding.contract_review_id.in_(review_ids)
                    )
                )
            ).all()
        )
    return {"reviews": len(review_ids), "findings": findings}


async def _gather_status(db: AsyncSession, *, enabled: bool) -> DemoStatus:
    counts = await _counts(db)
    return DemoStatus(enabled=enabled, seeded=counts["reviews"] > 0, counts=counts)


async def _reset(db: AsyncSession) -> dict[str, int]:
    rows = (
        await db.execute(
            select(ContractReview).where(ContractReview.title.like(f"{DEMO_PREFIX}%"))
        )
    ).scalars().all()
    counts = await _counts(db)
    for review in rows:
        await db.delete(review)  # cascade removes findings
    await db.commit()
    return counts


async def _seed(db: AsyncSession) -> DemoStatus:
    await _reset(db)
    for spec in DEMO_REVIEWS:
        review = ContractReview(
            title=spec["title"],
            contract_text=spec["contract_text"],
            risk_score=spec["risk_score"],
            status=spec["status"],
            findings=[ClauseFinding(**f) for f in spec["findings"]],
        )
        db.add(review)
    await db.commit()
    return await _gather_status(db, enabled=True)


def _require_enabled() -> None:
    if not settings.enable_demo_mode:
        raise HTTPException(
            status.HTTP_403_FORBIDDEN,
            "Demo mode is disabled (set ENABLE_DEMO_MODE=true)",
        )


@router.get("/demo/status")
async def demo_status(db: AsyncSession = Depends(get_db)) -> dict:
    """Returns enabled:false (200) when the flag is off so the landing page
    can hide the demo section quietly instead of erroring."""
    return asdict(await _gather_status(db, enabled=settings.enable_demo_mode))


@router.post("/demo/seed")
async def demo_seed(db: AsyncSession = Depends(get_db)) -> dict:
    _require_enabled()
    return asdict(await _seed(db))


@router.delete("/demo/reset")
async def demo_reset(db: AsyncSession = Depends(get_db)) -> dict:
    _require_enabled()
    return {"counts": await _reset(db)}
