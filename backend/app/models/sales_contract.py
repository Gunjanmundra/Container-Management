from decimal import Decimal
from typing import TYPE_CHECKING

from sqlalchemy import CheckConstraint, ForeignKey, Numeric, String, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel
from app.models.user import User


if TYPE_CHECKING:
    from app.models.container import Container


class SalesContract(BaseModel):
    __tablename__ = "sales_contracts"

    __table_args__ = (
        CheckConstraint(
            "status IN ('ACTIVE', 'CLOSED')",
            name="ck_sales_contract_status",
        ),
    )

    contract_no: Mapped[str] = mapped_column(
        String(50),
        unique=True,
        index=True,
        nullable=False,
    )

    rate: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        nullable=False,
    )

    approx_qty_mt: Mapped[Decimal] = mapped_column(
        Numeric(12, 2),
        nullable=False,
    )

    status: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="ACTIVE",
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

    created_by_user: Mapped[User] = relationship(
        foreign_keys=[created_by],
    )

    updated_by_user: Mapped[User] = relationship(
        foreign_keys=[updated_by],
    )

    containers: Mapped[list["Container"]] = relationship(
        "Container",
        back_populates="sales_contract",
    )

    def __repr__(self) -> str:
        return (
            f"<SalesContract("
            f"id={self.id}, "
            f"contract_no='{self.contract_no}'"
            f")>"
        )