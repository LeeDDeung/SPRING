"""add_time_capsules

Revision ID: 00255d91c6a2
Revises: 871817b2ac62
Create Date: 2026-03-26 09:56:10.610291

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = '00255d91c6a2'
down_revision: Union[str, None] = '871817b2ac62'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table('time_capsules',
    sa.Column('id', sa.BigInteger(), autoincrement=True, nullable=False),
    sa.Column('session_id', sa.UUID(), nullable=False),
    sa.Column('current_mood', sa.String(length=50), nullable=False),
    sa.Column('letter_content', sa.Text(), nullable=False),
    sa.Column('ai_encouragement', sa.Text(), nullable=False),
    sa.Column('open_date', sa.Date(), nullable=False),
    sa.Column('is_opened', sa.Boolean(), nullable=False),
    sa.Column('ai_reflection', sa.Text(), nullable=True),
    sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
    sa.Column('opened_at', sa.DateTime(timezone=True), nullable=True),
    sa.ForeignKeyConstraint(['session_id'], ['user_sessions.id'], ),
    sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_time_capsules_session_id'), 'time_capsules', ['session_id'], unique=False)


def downgrade() -> None:
    op.drop_index(op.f('ix_time_capsules_session_id'), table_name='time_capsules')
    op.drop_table('time_capsules')
