from datetime import date
from decimal import Decimal
from typing import TYPE_CHECKING

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    Date,
    ForeignKey,
    Numeric,
    String,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel
from app.models.user import User


if TYPE_CHECKING:
    from app.models.sales_contract import SalesContract


class Container(BaseModel):
    __tablename__ = "containers"

    __table_args__ = (
        CheckConstraint(
            "arrival_status IN "
            "('PENDING', 'IN_TRANSIT', 'DELIVERED', 'DELAYED')",
            name="ck_container_arrival_status",
        ),
        CheckConstraint(
            "container_size IN ('20', '40')",
            name="ck_container_size",
        ),
        CheckConstraint(
            "free_days IS NULL OR "
            "(free_days >= 1 AND free_days <= 31)",
            name="ck_container_free_days",
        ),
    )

    sales_contract_id: Mapped[int] = mapped_column(
        ForeignKey("sales_contracts.id"),
        nullable=False,
        index=True,
    )

    container_no: Mapped[str] = mapped_column(
        String(20),
        unique=True,
        index=True,
        nullable=False,
    )

    description: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    company_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    job_no: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    invoice_no: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    pol: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    destination: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    actual_qty_mt: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        nullable=False,
    )

    arrival_status: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="PENDING",
    )

    eta_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True,
    )

    actual_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True,
    )

    advance_payment_amount: Mapped[Decimal | None] = mapped_column(
        Numeric(12, 2),
        nullable=True,
    )

    advance_payment_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True,
    )

    released_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True,
    )

    released_amount: Mapped[Decimal | None] = mapped_column(
        Numeric(12, 2),
        nullable=True,
    )

    bl_no: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    boe_no: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True,
    )

    shipping_line: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    container_size: Mapped[str] = mapped_column(
        String(2),
        nullable=False,
    )

    remarks: Mapped[str | None] = mapped_column(
        String(2000),
        nullable=True,
    )

    free_days: Mapped[int | None] = mapped_column(
        nullable=True,
    )

    last_date_of_container: Mapped[date | None] = mapped_column(
        Date,
        nullable=True,
    )

    claims: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=False,
    )

    is_active: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
        server_default="true",
        index=True,
    )

    created_by: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
    )

    updated_by: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
    )

    sales_contract: Mapped["SalesContract"] = relationship(
        "SalesContract",
        back_populates="containers",
    )

    created_by_user: Mapped[User] = relationship(
        foreign_keys=[created_by],
    )

    updated_by_user: Mapped[User] = relationship(
        foreign_keys=[updated_by],
    )

    def __repr__(self) -> str:
        return (
            f"<Container("
            f"id={self.id}, "
            f"container_no='{self.container_no}'"
            f")>"
        )