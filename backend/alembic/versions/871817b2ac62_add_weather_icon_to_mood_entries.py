"""add_weather_icon_to_mood_entries

Revision ID: 871817b2ac62
Revises: 79c0b15335c8
Create Date: 2026-03-26 09:52:26.235109

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = '871817b2ac62'
down_revision: Union[str, None] = '79c0b15335c8'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('mood_entries', sa.Column('weather_icon', sa.String(length=10), nullable=True))


def downgrade() -> None:
    op.drop_column('mood_entries', 'weather_icon')
