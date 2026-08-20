from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class UserSummary(BaseModel):
    id: int
    name: str


class SalesContractResponse(BaseModel):
    id: int
    contract_no: str
    rate: Decimal
    approx_qty_mt: Decimal
    status: str

    created_by: UserSummary
    created_at: datetime

    updated_by: UserSummary
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class SalesContractCreate(BaseModel):
    contract_no: str = Field(
        min_length=1,
        max_length=50,
    )

    rate: Decimal = Field(
        gt=0,
        decimal_places=2,
    )

    approx_qty_mt: Decimal = Field(
        gt=0,
        decimal_places=2,
    )

    status: str = Field(
        default="ACTIVE",
    )


class SalesContractUpdate(BaseModel):
    contract_no: str = Field(
        min_length=1,
        max_length=50,
    )

    rate: Decimal = Field(
        gt=0,
        decimal_places=2,
    )

    approx_qty_mt: Decimal = Field(
        gt=0,
        decimal_places=2,
    )

    status: str