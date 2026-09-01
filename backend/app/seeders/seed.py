from app.core.config import settings
from app.database.session import SessionLocal
from app.models.role import Role
from app.repositories.role_repository import role_repository
from app.repositories.user_repository import user_repository
from app.services.auth_service import auth_service


def seed_database():
    db = SessionLocal()

    try:
        roles = [
            {
                "name": "Admin",
                "description": "System Administrator",
            },
            {
                "name": "Manager",
                "description": "Business Manager",
            },
            {
                "name": "Operator",
                "description": "Operations User",
            },
        ]

        admin_role = None

        for role_data in roles:
            role = role_repository.get_by_name(
                db,
                role_data["name"],
            )

            if not role:
                role = role_repository.create(
                    db,
                    Role(**role_data),
                )

            if role.name == "Admin":
                admin_role = role

        if admin_role is None:
            raise RuntimeError("Admin role could not be created or found.")

        admin = user_repository.get_by_email(
            db,
            settings.ADMIN_EMAIL,
        )

        if not admin:
            auth_service.create_user(
                db=db,
                first_name="Admin",
                last_name="User",
                email=settings.ADMIN_EMAIL,
                password=settings.ADMIN_PASSWORD,
                phone=None,
                role_id=admin_role.id,
            )

            print("Admin user created.")
        else:
            print("Admin user already exists.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_database()
