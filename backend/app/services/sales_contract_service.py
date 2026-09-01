from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.sales_contract import SalesContract
from app.repositories.sales_contract_repository import (
    sales_contract_repository,
)
from app.repositories.container_repository import container_repository
from app.schemas.sales_contract import (
    SalesContractCreate,
    SalesContractUpdate,
)


class SalesContractService:
    """
    Contains business logic related to Sales Contracts.
    """

    def get_all_sales_contracts(
        self,
        db: Session,
    ):
        return sales_contract_repository.get_all(db)

    def get_sales_contract_by_id(
        self,
        db: Session,
        sales_contract_id: int,
    ) -> SalesContract | None:

        return sales_contract_repository.get_by_id(
            db=db,
            sales_contract_id=sales_contract_id,
        )

    def create_sales_contract(
        self,
        db: Session,
        request: SalesContractCreate,
        user_id: int,
    ) -> SalesContract:

        existing_contract = (
            sales_contract_repository.get_by_contract_no(
                db=db,
                contract_no=request.contract_no,
            )
        )

        if existing_contract:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Sales contract number already exists",
            )

        sales_contract = SalesContract(
            contract_no=request.contract_no,
            rate=request.rate,
            approx_qty_mt=request.approx_qty_mt,
            status=request.status,
            created_by=user_id,
            updated_by=user_id,
        )

        return sales_contract_repository.create(
            db=db,
            sales_contract=sales_contract,
        )

    def update_sales_contract(
        self,
        db: Session,
        sales_contract_id: int,
        request: SalesContractUpdate,
        user_id: int,
    ) -> SalesContract | None:

        sales_contract = (
            sales_contract_repository.get_by_id(
                db=db,
                sales_contract_id=sales_contract_id,
            )
        )

        if sales_contract is None:
            return None

        existing_contract = (
            sales_contract_repository.get_by_contract_no(
                db=db,
                contract_no=request.contract_no,
            )
        )

        if (
            existing_contract
            and existing_contract.id != sales_contract.id
        ):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Sales contract number already exists",
            )

        sales_contract.contract_no = request.contract_no
        sales_contract.rate = request.rate
        sales_contract.approx_qty_mt = request.approx_qty_mt
        sales_contract.status = request.status
        sales_contract.updated_by = user_id

        return sales_contract_repository.update(
            db=db,
            sales_contract=sales_contract,
        )

    def delete_sales_contract(
        self,
        db: Session,
        sales_contract_id: int,
        user_id: int,
    ) -> None:
        sales_contract = sales_contract_repository.get_by_id(
            db=db,
            sales_contract_id=sales_contract_id,
        )

        if sales_contract is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Sales contract not found",
            )

        active_container_count = (
            container_repository.count_active_by_sales_contract(
                db=db,
                sales_contract_id=sales_contract_id,
            )
        )

        if active_container_count > 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=(
                    f"Cannot delete Sales Contract "
                    f"{sales_contract.contract_no} because it has "
                    f"{active_container_count} active container"
                    f"{'s' if active_container_count != 1 else ''} linked to it. "
                    "Please delete the linked containers first."
                ),
            )

        sales_contract.updated_by = user_id
        sales_contract_repository.delete(
            db=db,
            sales_contract=sales_contract,
        )


sales_contract_service = SalesContractService()