from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.models.user import User


class UserRepository:
    """
    Handles all database operations related to Users.
    """

    def get_by_id(
        self,
        db: Session,
        user_id: int,
    ) -> User | None:

        stmt = (
            select(User)
            .options(joinedload(User.role))
            .where(User.id == user_id)
        )

        return db.scalar(stmt)

    def get_by_email(
        self,
        db: Session,
        email: str,
    ) -> User | None:

        stmt = (
                select(User)
                .options(joinedload(User.role))
                .where(User.email == email)
        )

        return db.scalar(stmt)

    def get_all(
        self,
        db: Session,
    ) -> list[User]:
        stmt = select(User).order_by(User.id)
        return list(db.scalars(stmt).all())

    def create(
        self,
        db: Session,
        user: User,
    ) -> User:
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    def update(
        self,
        db: Session,
        user: User,
    ) -> User:
        db.commit()
        db.refresh(user)
        return user

    def delete(
        self,
        db: Session,
        user: User,
    ) -> None:
        db.delete(user)
        db.commit()

    def get_by_email_except_user(
        self,
        db: Session,
        email: str,
        user_id: int,
    ) -> User | None:

        stmt = (
            select(User)
            .where(User.email == email)
            .where(User.id != user_id)
        )

        return db.scalar(stmt)


user_repository = UserRepository()