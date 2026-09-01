"""add is_active to containers

Revision ID: 9c1e060e11a7
Revises: 70fd71037564
Create Date: 2026-09-02 00:13:59.867162

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '9c1e060e11a7'
down_revision: Union[str, Sequence[str], None] = '70fd71037564'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "containers",
        sa.Column(
            "is_active",
            sa.Boolean(),
            nullable=False,
            server_default=sa.text("true"),
        ),
    )

    op.create_index(
        "ix_containers_is_active",
        "containers",
        ["is_active"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_containers_is_active",
        table_name="containers",
    )

    op.drop_column(
        "containers",
        "is_active",
    )
