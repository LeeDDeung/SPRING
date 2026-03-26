"""add_achievements

Revision ID: 9cf358efac2e
Revises: 00255d91c6a2
Create Date: 2026-03-26 09:59:14.693307

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = '9cf358efac2e'
down_revision: Union[str, None] = '00255d91c6a2'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table('achievements',
    sa.Column('id', sa.BigInteger(), autoincrement=True, nullable=False),
    sa.Column('session_id', sa.UUID(), nullable=False),
    sa.Column('achievement_key', sa.String(length=50), nullable=False),
    sa.Column('unlocked_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
    sa.ForeignKeyConstraint(['session_id'], ['user_sessions.id'], ),
    sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_achievements_session_id'), 'achievements', ['session_id'], unique=False)


def downgrade() -> None:
    op.drop_index(op.f('ix_achievements_session_id'), table_name='achievements')
    op.drop_table('achievements')
