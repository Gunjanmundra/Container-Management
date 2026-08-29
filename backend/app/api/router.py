from fastapi import APIRouter

from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.sales_contract import router as sales_contract_router
from app.api.container import router as container

api_router = APIRouter()

api_router.include_router(auth_router)
api_router.include_router(users_router)
api_router.include_router(sales_contract_router)
api_router.include_router(container)