from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.models.container import Container


class ContainerRepository:
    """
    Handles database operations related to Containers.
    """

    def get_all(
        self,
        db: Session,
        search: str | None = None,
        arrival_status: str | None = None,
        sales_contract_id: int | None = None,
    ) -> list[Container]:

        stmt = (
            select(Container)
            .options(
                joinedload(
                    Container.created_by_user
                ),
                joinedload(
                    Container.updated_by_user
                ),
                joinedload(
                    Container.sales_contract
                ),
            )
            .where(
                Container.is_active.is_(True)
            )
        )

        if search:
            search_pattern = (
                f"%{search.strip()}%"
            )

            stmt = stmt.where(
                Container.container_no.ilike(
                    search_pattern
                )
                | Container.company_name.ilike(
                    search_pattern
                )
                | Container.job_no.ilike(
                    search_pattern
                )
                | Container.invoice_no.ilike(
                    search_pattern
                )
                | Container.bl_no.ilike(
                    search_pattern
                )
                | Container.boe_no.ilike(
                    search_pattern
                )
            )

        if arrival_status:
            stmt = stmt.where(
                Container.arrival_status
                == arrival_status
            )

        if sales_contract_id:
            stmt = stmt.where(
                Container.sales_contract_id
                == sales_contract_id
            )

        stmt = stmt.order_by(
            Container.id.desc()
        )

        return list(
            db.scalars(stmt)
            .unique()
            .all()
        )

    def get_by_id(
        self,
        db: Session,
        container_id: int,
    ) -> Container | None:

        stmt = (
            select(Container)
            .options(
                joinedload(
                    Container.created_by_user
                ),
                joinedload(
                    Container.updated_by_user
                ),
                joinedload(
                    Container.sales_contract
                ),
            )
            .where(
                Container.id == container_id
            )
        )

        return db.scalar(stmt)

    def get_by_container_no(
        self,
        db: Session,
        container_no: str,
    ) -> Container | None:

        stmt = select(Container).where(
            Container.container_no
            == container_no
        )

        return db.scalar(stmt)

    def create(
        self,
        db: Session,
        container: Container,
    ) -> Container:

        db.add(container)
        db.commit()

        db.refresh(container)

        return self.get_by_id(
            db=db,
            container_id=container.id,
        )

    def update(
        self,
        db: Session,
        container: Container,
    ) -> Container:

        db.add(container)
        db.commit()

        db.refresh(container)

        return self.get_by_id(
            db=db,
            container_id=container.id,
        )

    def delete(
        self,
        db: Session,
        container: Container,
    ) -> None:

        container.is_active = False

        db.add(container)
        db.commit()

    def count_active_by_sales_contract(
        self,
        db: Session,
        sales_contract_id: int,
    ) -> int:
        stmt = (
            select(func.count(Container.id))
            .where(
                Container.sales_contract_id == sales_contract_id,
                Container.is_active.is_(True),
            )
        )

        return db.scalar(stmt) or 0


container_repository = ContainerRepository()