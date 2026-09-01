"""add is_active to sales contracts

Revision ID: b53c098bc90e
Revises: 9c1e060e11a7
Create Date: 2026-09-02 00:33:35.450608

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'b53c098bc90e'
down_revision: Union[str, Sequence[str], None] = '9c1e060e11a7'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "sales_contracts",
        sa.Column(
            "is_active",
            sa.Boolean(),
            nullable=False,
            server_default=sa.text("true"),
        ),
    )

    op.create_index(
        "ix_sales_contracts_is_active",
        "sales_contracts",
        ["is_active"],
    )


def downgrade() -> None:
    op.drop_index(
        "ix_sales_contracts_is_active",
        table_name="sales_contracts",
    )

    op.drop_column(
        "sales_contracts",
        "is_active",
    )
