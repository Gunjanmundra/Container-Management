from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.sales_contract import SalesContract
from app.repositories.sales_contract_repository import (
    sales_contract_repository,
)
from app.schemas.sales_contract import SalesContractCreate


class SalesContractService:
    """
    Contains business logic related to Sales Contracts.
    """

    def get_all_sales_contracts(
        self,
        db: Session,
    ):
        return sales_contract_repository.get_all(db)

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


sales_contract_service = SalesContractService()