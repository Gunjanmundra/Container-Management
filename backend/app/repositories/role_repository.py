from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.role import Role


class RoleRepository:
    """
    Handles all database operations related to roles.
    """

    def get_by_name(
        self,
        db: Session,
        name: str,
    ) -> Role | None:
        stmt = select(Role).where(Role.name == name)
        return db.scalar(stmt)

    def create(
        self,
        db: Session,
        role: Role,
    ) -> Role:
        db.add(role)
        db.commit()
        db.refresh(role)
        return role


role_repository = RoleRepository()