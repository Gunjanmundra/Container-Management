from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.dependencies.auth import get_current_active_user
from app.models.sales_contract import SalesContract
from app.models.user import User
from app.schemas.sales_contract import (
    SalesContractCreate,
    SalesContractResponse,
)
from app.services.sales_contract_service import (
    sales_contract_service,
)


router = APIRouter(
    prefix="/sales-contracts",
    tags=["Sales Contracts"],
)


def _to_response(
    contract: SalesContract,
) -> SalesContractResponse:
    return SalesContractResponse(
        id=contract.id,
        contract_no=contract.contract_no,
        rate=contract.rate,
        approx_qty_mt=contract.approx_qty_mt,
        status=contract.status,
        created_by={
            "id": contract.created_by_user.id,
            "name": (
                f"{contract.created_by_user.first_name} "
                f"{contract.created_by_user.last_name}"
            ).strip(),
        },
        created_at=contract.created_at,
        updated_by={
            "id": contract.updated_by_user.id,
            "name": (
                f"{contract.updated_by_user.first_name} "
                f"{contract.updated_by_user.last_name}"
            ).strip(),
        },
        updated_at=contract.updated_at,
    )


@router.get(
    "",
    response_model=list[SalesContractResponse],
)
def get_sales_contracts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    sales_contracts = (
        sales_contract_service.get_all_sales_contracts(
            db=db,
        )
    )

    return [
        _to_response(contract)
        for contract in sales_contracts
    ]


@router.post(
    "",
    response_model=SalesContractResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_sales_contract(
    request: SalesContractCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    sales_contract = (
        sales_contract_service.create_sales_contract(
            db=db,
            request=request,
            user_id=current_user.id,
        )
    )

    return _to_response(sales_contract)