from sqlalchemy.orm import Session

from app.core.exceptions import (
    DuplicateResourceException,
    ResourceNotFoundException,
)
from app.core.security import hash_password
from app.models.user import User
from app.repositories.user_repository import user_repository
from app.schemas.user import UserCreate, UserUpdate


class UserService:
    """
    Contains business logic related to Users.
    """

    def get_all_users(
        self,
        db: Session,
    ) -> list[User]:
        return user_repository.get_all(db)

    def get_user_by_id(
        self,
        db: Session,
        user_id: int,
    ) -> User:

        user = user_repository.get_by_id(
            db=db,
            user_id=user_id,
        )

        if user is None:
            raise ResourceNotFoundException("User")

        return user

    def create_user(
        self,
        db: Session,
        user_data: UserCreate,
    ) -> User:

        existing_user = user_repository.get_by_email(
            db=db,
            email=user_data.email,
        )

        if existing_user:
            raise DuplicateResourceException("Email")

        user = User(
            first_name=user_data.first_name,
            last_name=user_data.last_name,
            email=user_data.email,
            hashed_password=hash_password(user_data.password),
            phone=user_data.phone,
            role_id=user_data.role_id,
            is_active=user_data.is_active,
        )

        return user_repository.create(
            db=db,
            user=user,
        )

    def update_user(
        self,
        db: Session,
        user_id: int,
        user_data: UserUpdate,
    ) -> User:

        user = self.get_user_by_id(
            db=db,
            user_id=user_id,
        )

        update_data = user_data.model_dump(exclude_unset=True)

        if (
            "email" in update_data
            and update_data["email"] != user.email
        ):
            existing_user = user_repository.get_by_email_except_user(
                db=db,
                email=update_data["email"],
                user_id=user.id,
            )

            if existing_user:
                raise DuplicateResourceException("Email")

        for field, value in update_data.items():
            setattr(user, field, value)

        return user_repository.update(
            db=db,
            user=user,
        )

    def delete_user(
        self,
        db: Session,
        user_id: int,
    ) -> None:

        user = self.get_user_by_id(
            db=db,
            user_id=user_id,
        )

        user_repository.delete(
            db=db,
            user=user,
        )


user_service = UserService()