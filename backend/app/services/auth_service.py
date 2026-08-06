from datetime import datetime, timedelta, timezone

from jose import jwt
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.security import hash_password, verify_password
from app.models.user import User
from app.repositories.user_repository import user_repository


class AuthService:
    """
    Handles authentication business logic.
    """

    def authenticate_user(
        self,
        db: Session,
        email: str,
        password: str,
    ) -> User | None:
        """
        Authenticate a user using email and password.
        """

        user = user_repository.get_by_email(
            db=db,
            email=email,
        )

        if not user:
            return None

        if not verify_password(
            password,
            user.hashed_password,
        ):
            return None

        return user

    def create_access_token(
        self,
        user_id: int,
    ) -> str:
        """
        Generate a JWT access token.
        """

        expire = datetime.now(timezone.utc) + timedelta(
            minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
        )

        payload = {
            "sub": str(user_id),
            "exp": expire,
        }

        return jwt.encode(
            payload,
            settings.SECRET_KEY,
            algorithm=settings.ALGORITHM,
        )

    def create_user(
        self,
        db: Session,
        first_name: str,
        last_name: str,
        email: str,
        password: str,
        role_id: int,
        phone: str | None = None,
    ) -> User:
        """
        Create a new user.
        """

        user = User(
            first_name=first_name,
            last_name=last_name,
            email=email,
            hashed_password=hash_password(password),
            phone=phone,
            role_id=role_id,
        )

        return user_repository.create(
            db=db,
            user=user,
        )


auth_service = AuthService()