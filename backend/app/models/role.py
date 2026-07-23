from sqlalchemy import String
from sqlalchemy.orm import Mapped
from sqlalchemy.orm import mapped_column
from sqlalchemy.orm import relationship
from typing import List

from app.models.base import BaseModel


class Role(BaseModel):
    __tablename__ = "roles"

    __table_args__ = {
        "comment": "Application roles"
    }

    name: Mapped[str] = mapped_column(
        String(50),
        unique=True,
        nullable=False,
    )

    description: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    users: Mapped[List["User"]] = relationship(
        back_populates="role"
    )

    def __repr__(self):
        return f"<Role(id={self.id}, name='{self.name}')>"