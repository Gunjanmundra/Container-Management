from datetime import date, datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class ContainerUserResponse(BaseModel):
    id: int
    name: str


class ContainerBase(BaseModel):
    sales_contract_id: int = Field(
        gt=0,
    )

    container_no: str = Field(
        min_length=1,
        max_length=20,
    )

    description: str = Field(
        min_length=1,
        max_length=255,
    )

    company_name: str = Field(
        min_length=1,
        max_length=255,
    )

    job_no: str | None = Field(
        default=None,
        max_length=100,
    )

    invoice_no: str | None = Field(
        default=None,
        max_length=100,
    )

    pol: str | None = Field(
        default=None,
        max_length=255,
    )

    destination: str | None = Field(
        default=None,
        max_length=255,
    )

    actual_qty_mt: Decimal = Field(
        ge=0,
        decimal_places=2,
    )

    arrival_status: str = Field(
        default="PENDING",
    )

    eta_date: date | None = None

    actual_date: date | None = None

    advance_payment_amount: Decimal | None = Field(
        default=None,
        ge=0,
        decimal_places=2,
    )

    advance_payment_date: date | None = None

    released_date: date | None = None

    released_amount: Decimal | None = Field(
        default=None,
        ge=0,
        decimal_places=2,
    )

    bl_no: str | None = Field(
        default=None,
        max_length=100,
    )

    boe_no: str | None = Field(
        default=None,
        max_length=100,
    )

    shipping_line: str | None = Field(
        default=None,
        max_length=255,
    )

    container_size: str = Field(
        default="20",
    )

    remarks: str | None = Field(
        default=None,
        max_length=2000,
    )

    free_days: int | None = Field(
        default=None,
        ge=1,
        le=31,
    )

    claims: bool = False


class ContainerCreate(ContainerBase):
    pass


class ContainerUpdate(ContainerBase):
    pass


class ContainerResponse(ContainerBase):
    id: int

    sales_contract_no: str

    last_date_of_container: date | None

    is_active: bool

    created_by: ContainerUserResponse
    created_at: datetime

    updated_by: ContainerUserResponse
    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )