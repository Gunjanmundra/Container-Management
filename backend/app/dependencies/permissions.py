from fastapi import Depends

from app.core.exceptions import ForbiddenException
from app.dependencies.auth import get_current_active_user
from app.models.user import User


def require_roles(*allowed_roles: str):

    def dependency(
        current_user: User = Depends(get_current_active_user),
    ) -> User:

        if current_user.role is None:
            raise ForbiddenException("Role not assigned.")

        if current_user.role.name not in allowed_roles:
            raise ForbiddenException(
                "You don't have permission to perform this action."
            )

        return current_user

    return dependency


def require_admin():
    return require_roles("Admin")


def require_manager():
    return require_roles("Manager")


def require_operator():
    return require_roles("Operator")