"""SQLAlchemy base model."""

import uuid
from datetime import datetime

from sqlalchemy import func


def _utcnow_naive() -> datetime:
    # Columns are TIMESTAMP WITHOUT TIME ZONE; keep defaults naive so asyncpg
    # doesn't choke mixing aware/naive datetimes on insert.
    return datetime.utcnow()
from sqlalchemy.dialects.postgresql import UUID as PGUUID
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    """Base class for all SQLAlchemy models."""


class TimestampMixin:
    """Mixin for created_at and updated_at timestamps."""

    created_at: Mapped[datetime] = mapped_column(
        default=_utcnow_naive,
        server_default=func.now(),
    )
    updated_at: Mapped[datetime] = mapped_column(
        default=_utcnow_naive,
        onupdate=_utcnow_naive,
        server_default=func.now(),
    )


class UUIDMixin:
    """Mixin for UUID primary key."""

    id: Mapped[uuid.UUID] = mapped_column(
        PGUUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )
