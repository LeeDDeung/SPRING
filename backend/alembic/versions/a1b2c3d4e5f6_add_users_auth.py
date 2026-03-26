"""add_users_auth

Revision ID: a1b2c3d4e5f6
Revises: 9cf358efac2e
Create Date: 2026-03-26 12:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = 'a1b2c3d4e5f6'
down_revision: Union[str, None] = '9cf358efac2e'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table('users_auth',
        sa.Column('id', sa.BigInteger(), autoincrement=True, nullable=False),
        sa.Column('email', sa.String(length=255), nullable=False),
        sa.Column('hashed_password', sa.String(length=255), nullable=False),
        sa.Column('nickname', sa.String(length=30), nullable=False),
        sa.Column('session_id', sa.UUID(), nullable=False),
        sa.Column('is_admin', sa.Boolean(), nullable=False, server_default=sa.text('false')),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.Column('last_login_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id'),
        sa.UniqueConstraint('email'),
        sa.UniqueConstraint('session_id'),
    )
    op.create_index(op.f('ix_users_auth_email'), 'users_auth', ['email'], unique=True)
    op.create_index(op.f('ix_users_auth_session_id'), 'users_auth', ['session_id'], unique=True)


def downgrade() -> None:
    op.drop_index(op.f('ix_users_auth_session_id'), table_name='users_auth')
    op.drop_index(op.f('ix_users_auth_email'), table_name='users_auth')
    op.drop_table('users_auth')
