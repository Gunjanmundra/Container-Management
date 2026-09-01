from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.models.sales_contract import SalesContract


class SalesContractRepository:
    """
    Handles database operations related to Sales Contracts.
    """

    def get_all(
        self,
        db: Session,
    ) -> list[SalesContract]:

        stmt = (
            select(SalesContract)
            .options(
                joinedload(SalesContract.created_by_user),
                joinedload(SalesContract.updated_by_user),
            )
            .where(
                SalesContract.is_active.is_(True)
            )
            .order_by(SalesContract.id.desc())
        )

        return list(db.scalars(stmt).all())

    def get_by_id(
        self,
        db: Session,
        sales_contract_id: int,
    ) -> SalesContract | None:

        stmt = (
            select(SalesContract)
            .options(
                joinedload(SalesContract.created_by_user),
                joinedload(SalesContract.updated_by_user),
            )
            .where(
                SalesContract.id == sales_contract_id,
                SalesContract.is_active.is_(True),
            )
        )

        return db.scalar(stmt)

    def get_by_contract_no(
        self,
        db: Session,
        contract_no: str,
    ) -> SalesContract | None:

        stmt = select(SalesContract).where(
            SalesContract.contract_no == contract_no
        )

        return db.scalar(stmt)

    def create(
        self,
        db: Session,
        sales_contract: SalesContract,
    ) -> SalesContract:

        db.add(sales_contract)
        db.commit()

        db.refresh(sales_contract)

        return self.get_by_id(
            db=db,
            sales_contract_id=sales_contract.id,
        )

    def update(
        self,
        db: Session,
        sales_contract: SalesContract,
    ) -> SalesContract:

        db.add(sales_contract)
        db.commit()

        db.refresh(sales_contract)

        return self.get_by_id(
            db=db,
            sales_contract_id=sales_contract.id,
        )

    def delete(
        self,
        db: Session,
        sales_contract: SalesContract,
    ) -> None:

        sales_contract.is_active = False

        db.add(sales_contract)
        db.commit()


sales_contract_repository = SalesContractRepository()