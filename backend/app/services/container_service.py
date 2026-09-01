from datetime import timedelta

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.container import Container

from app.repositories.container_repository import (
    container_repository,
)

from app.repositories.sales_contract_repository import (
    sales_contract_repository,
)

from app.schemas.container import (
    ContainerCreate,
    ContainerUpdate,
)


VALID_ARRIVAL_STATUSES = {
    "PENDING",
    "IN_TRANSIT",
    "DELIVERED",
    "DELAYED",
}

VALID_CONTAINER_SIZES = {
    "20",
    "40",
}


class ContainerService:
    """
    Contains business logic related to Containers.
    """

    @staticmethod
    def _validate_business_rules(
        arrival_status: str,
        container_size: str,
    ) -> None:

        if (
            arrival_status
            not in VALID_ARRIVAL_STATUSES
        ):
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="Invalid arrival status.",
            )

        if (
            container_size
            not in VALID_CONTAINER_SIZES
        ):
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=(
                    "Container size must be "
                    "20 or 40."
                ),
            )

    @staticmethod
    def _calculate_last_date(
        actual_date,
        free_days: int | None,
    ):

        if (
            actual_date is None
            or free_days is None
        ):
            return None

        return actual_date + timedelta(
            days=free_days - 1
        )

    def _validate_sales_contract(
        self,
        db: Session,
        sales_contract_id: int,
    ) -> None:

        sales_contract = (
            sales_contract_repository.get_by_id(
                db=db,
                sales_contract_id=sales_contract_id,
            )
        )

        if sales_contract is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Sales contract not found.",
            )

    def get_all(
        self,
        db: Session,
        search: str | None = None,
        arrival_status: str | None = None,
        sales_contract_id: int | None = None,
    ) -> list[Container]:

        if (
            arrival_status
            and arrival_status
            not in VALID_ARRIVAL_STATUSES
        ):
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="Invalid arrival status.",
            )

        return container_repository.get_all(
            db=db,
            search=search,
            arrival_status=arrival_status,
            sales_contract_id=sales_contract_id,
        )

    def get_by_id(
        self,
        db: Session,
        container_id: int,
    ) -> Container | None:

        return container_repository.get_by_id(
            db=db,
            container_id=container_id,
        )

    def create(
        self,
        db: Session,
        data: ContainerCreate,
        user_id: int,
    ) -> Container:

        self._validate_business_rules(
            arrival_status=data.arrival_status,
            container_size=data.container_size,
        )

        self._validate_sales_contract(
            db=db,
            sales_contract_id=data.sales_contract_id,
        )

        container_no = (
            data.container_no.strip()
        )

        existing = (
            container_repository.get_by_container_no(
                db=db,
                container_no=container_no,
            )
        )

        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=(
                    "Container number already exists."
                ),
            )

        container = Container(
            sales_contract_id=data.sales_contract_id,

            container_no=container_no,

            description=data.description.strip(),

            company_name=data.company_name.strip(),

            job_no=(
                data.job_no.strip()
                if data.job_no
                else None
            ),

            invoice_no=(
                data.invoice_no.strip()
                if data.invoice_no
                else None
            ),

            pol=(
                data.pol.strip()
                if data.pol
                else None
            ),

            destination=(
                data.destination.strip()
                if data.destination
                else None
            ),

            actual_qty_mt=data.actual_qty_mt,

            arrival_status=data.arrival_status,

            eta_date=data.eta_date,

            actual_date=data.actual_date,

            advance_payment_amount=(
                data.advance_payment_amount
            ),

            advance_payment_date=(
                data.advance_payment_date
            ),

            released_date=data.released_date,

            released_amount=(
                data.released_amount
            ),

            bl_no=(
                data.bl_no.strip()
                if data.bl_no
                else None
            ),

            boe_no=(
                data.boe_no.strip()
                if data.boe_no
                else None
            ),

            shipping_line=(
                data.shipping_line.strip()
                if data.shipping_line
                else None
            ),

            container_size=data.container_size,

            remarks=(
                data.remarks.strip()
                if data.remarks
                else None
            ),

            free_days=data.free_days,

            last_date_of_container=(
                self._calculate_last_date(
                    data.actual_date,
                    data.free_days,
                )
            ),

            claims=data.claims,

            is_active=True,

            created_by=user_id,
            updated_by=user_id,
        )

        return container_repository.create(
            db=db,
            container=container,
        )

    def update(
        self,
        db: Session,
        container_id: int,
        data: ContainerUpdate,
        user_id: int,
    ) -> Container:

        self._validate_business_rules(
            arrival_status=data.arrival_status,
            container_size=data.container_size,
        )

        self._validate_sales_contract(
            db=db,
            sales_contract_id=data.sales_contract_id,
        )

        container = (
            container_repository.get_by_id(
                db=db,
                container_id=container_id,
            )
        )

        if container is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Container not found.",
            )

        container_no = (
            data.container_no.strip()
        )

        existing = (
            container_repository.get_by_container_no(
                db=db,
                container_no=container_no,
            )
        )

        if (
            existing
            and existing.id != container.id
        ):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=(
                    "Container number already exists."
                ),
            )

        container.sales_contract_id = (
            data.sales_contract_id
        )

        container.container_no = (
            container_no
        )

        container.description = (
            data.description.strip()
        )

        container.company_name = (
            data.company_name.strip()
        )

        container.job_no = (
            data.job_no.strip()
            if data.job_no
            else None
        )

        container.invoice_no = (
            data.invoice_no.strip()
            if data.invoice_no
            else None
        )

        container.pol = (
            data.pol.strip()
            if data.pol
            else None
        )

        container.destination = (
            data.destination.strip()
            if data.destination
            else None
        )

        container.actual_qty_mt = (
            data.actual_qty_mt
        )

        container.arrival_status = (
            data.arrival_status
        )

        container.eta_date = (
            data.eta_date
        )

        container.actual_date = (
            data.actual_date
        )

        container.advance_payment_amount = (
            data.advance_payment_amount
        )

        container.advance_payment_date = (
            data.advance_payment_date
        )

        container.released_date = (
            data.released_date
        )

        container.released_amount = (
            data.released_amount
        )

        container.bl_no = (
            data.bl_no.strip()
            if data.bl_no
            else None
        )

        container.boe_no = (
            data.boe_no.strip()
            if data.boe_no
            else None
        )

        container.shipping_line = (
            data.shipping_line.strip()
            if data.shipping_line
            else None
        )

        container.container_size = (
            data.container_size
        )

        container.remarks = (
            data.remarks.strip()
            if data.remarks
            else None
        )

        container.free_days = (
            data.free_days
        )

        container.last_date_of_container = (
            self._calculate_last_date(
                data.actual_date,
                data.free_days,
            )
        )

        container.claims = (
            data.claims
        )

        container.updated_by = (
            user_id
        )

        return container_repository.update(
            db=db,
            container=container,
        )

    def deactivate(
        self,
        db: Session,
        container_id: int,
        user_id: int,
    ) -> None:

        container = (
            container_repository.get_by_id(
                db=db,
                container_id=container_id,
            )
        )

        if container is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Container not found.",
            )

        if not container.is_active:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Container is already inactive.",
            )

        container.updated_by = user_id

        container_repository.deactivate(
            db=db,
            container=container,
        )


container_service = ContainerService()