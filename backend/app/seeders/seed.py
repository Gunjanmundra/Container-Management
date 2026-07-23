from app.database.session import SessionLocal
from app.models.role import Role
from app.repositories.role_repository import role_repository
from app.repositories.user_repository import user_repository
from app.services.auth_service import auth_service


def seed_database():
    db = SessionLocal()

    try:
        # Create Roles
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

        # Create Admin User

        admin_email = "admin@containermanagement.com"

        admin = user_repository.get_by_email(
            db,
            admin_email,
        )

        if not admin:

            auth_service.create_user(
                db=db,
                first_name="Admin",
                last_name="User",
                email=admin_email,
                password="Admin@123",
                phone=None,
                role_id=admin_role.id,
            )

            print("✅ Admin user created.")

        else:
            print("ℹ️ Admin user already exists.")

    finally:
        db.close()


if __name__ == "__main__":
    seed_database()