from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.dependencies.auth import get_current_active_user
from app.models.sales_contract import SalesContract
from app.models.user import User
from app.schemas.sales_contract import (
    SalesContractCreate,
    SalesContractResponse,
    SalesContractUpdate,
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


@router.get(
    "/{sales_contract_id}",
    response_model=SalesContractResponse,
)
def get_sales_contract(
    sales_contract_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    sales_contract = (
        sales_contract_service.get_sales_contract_by_id(
            db=db,
            sales_contract_id=sales_contract_id,
        )
    )

    if sales_contract is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Sales contract not found",
        )

    return _to_response(sales_contract)


@router.put(
    "/{sales_contract_id}",
    response_model=SalesContractResponse,
)
def update_sales_contract(
    sales_contract_id: int,
    request: SalesContractUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    sales_contract = (
        sales_contract_service.update_sales_contract(
            db=db,
            sales_contract_id=sales_contract_id,
            request=request,
            user_id=current_user.id,
        )
    )

    if sales_contract is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Sales contract not found",
        )

    return _to_response(sales_contract)

@router.delete(
    "/{sales_contract_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_sales_contract(
    sales_contract_id: int,

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_active_user,
    ),
):
    sales_contract_service.delete_sales_contract(
        db=db,
        sales_contract_id=sales_contract_id,
        user_id=current_user.id,
    )

    return None