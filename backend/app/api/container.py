from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    status,
)
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.dependencies.auth import (
    get_current_active_user,
)

from app.models.container import Container
from app.models.user import User

from app.schemas.container import (
    ContainerCreate,
    ContainerResponse,
    ContainerUpdate,
)

from app.services.container_service import (
    container_service,
)


router = APIRouter(
    prefix="/containers",
    tags=["Containers"],
)


def _to_response(
    container: Container,
) -> ContainerResponse:

    return ContainerResponse(
        id=container.id,

        sales_contract_id=(
            container.sales_contract_id
        ),

        sales_contract_no=(
            container.sales_contract.contract_no
        ),

        container_no=(
            container.container_no
        ),

        description=(
            container.description
        ),

        company_name=(
            container.company_name
        ),

        job_no=container.job_no,

        invoice_no=(
            container.invoice_no
        ),

        pol=container.pol,

        destination=(
            container.destination
        ),

        actual_qty_mt=(
            container.actual_qty_mt
        ),

        arrival_status=(
            container.arrival_status
        ),

        eta_date=container.eta_date,

        actual_date=(
            container.actual_date
        ),

        advance_payment_amount=(
            container.advance_payment_amount
        ),

        advance_payment_date=(
            container.advance_payment_date
        ),

        released_date=(
            container.released_date
        ),

        released_amount=(
            container.released_amount
        ),

        bl_no=container.bl_no,

        boe_no=container.boe_no,

        shipping_line=(
            container.shipping_line
        ),

        container_size=(
            container.container_size
        ),

        remarks=container.remarks,

        free_days=container.free_days,

        last_date_of_container=(
            container.last_date_of_container
        ),

        claims=container.claims,

        is_active=container.is_active,

        created_by={
            "id": container.created_by_user.id,
            "name": (
                f"{container.created_by_user.first_name} "
                f"{container.created_by_user.last_name}"
            ).strip(),
        },

        created_at=(
            container.created_at
        ),

        updated_by={
            "id": container.updated_by_user.id,
            "name": (
                f"{container.updated_by_user.first_name} "
                f"{container.updated_by_user.last_name}"
            ).strip(),
        },

        updated_at=(
            container.updated_at
        ),
    )


@router.get(
    "",
    response_model=list[ContainerResponse],
)
def get_containers(
    search: str | None = Query(
        default=None,
    ),

    arrival_status: str | None = Query(
        default=None,
    ),

    sales_contract_id: int | None = Query(
        default=None,
        gt=0,
    ),

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_active_user,
    ),
):

    containers = (
        container_service.get_all(
            db=db,
            search=search,
            arrival_status=arrival_status,
            sales_contract_id=sales_contract_id,
        )
    )

    return [
        _to_response(container)
        for container in containers
    ]


@router.get(
    "/{container_id}",
    response_model=ContainerResponse,
)
def get_container(
    container_id: int,

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_active_user,
    ),
):

    container = (
        container_service.get_by_id(
            db=db,
            container_id=container_id,
        )
    )

    if container is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Container not found",
        )

    return _to_response(container)


@router.post(
    "",
    response_model=ContainerResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_container(
    request: ContainerCreate,

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_active_user,
    ),
):

    container = (
        container_service.create(
            db=db,
            data=request,
            user_id=current_user.id,
        )
    )

    return _to_response(container)


@router.put(
    "/{container_id}",
    response_model=ContainerResponse,
)
def update_container(
    container_id: int,

    request: ContainerUpdate,

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_active_user,
    ),
):

    container = (
        container_service.update(
            db=db,
            container_id=container_id,
            data=request,
            user_id=current_user.id,
        )
    )

    return _to_response(container)


@router.patch(
    "/{container_id}/deactivate",
    status_code=status.HTTP_204_NO_CONTENT,
)
def deactivate_container(
    container_id: int,

    db: Session = Depends(get_db),

    current_user: User = Depends(
        get_current_active_user,
    ),
):

    container_service.deactivate(
        db=db,
        container_id=container_id,
        user_id=current_user.id,
    )