from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime, timezone

from database import Base


class ExperimentTable(Base):
    __tablename__ = "experiment_tables"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, default="Untitled Experiment")
    width = Column(Float, nullable=False, default=1200.0)   # mm
    depth = Column(Float, nullable=False, default=600.0)     # mm
    height = Column(Float, nullable=False, default=50.0)     # mm (table thickness)
    created_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))

    equipment = relationship("Equipment", back_populates="experiment", cascade="all, delete-orphan")


class Equipment(Base):
    __tablename__ = "equipment"

    id = Column(Integer, primary_key=True, index=True)
    experiment_id = Column(Integer, ForeignKey("experiment_tables.id"), nullable=False)
    type = Column(String(50), nullable=False)  # beaker, flask, light_source, power_supply, pc, monitor
    name = Column(String(200), nullable=False)
    position_x = Column(Float, default=0.0)
    position_y = Column(Float, default=0.0)
    position_z = Column(Float, default=0.0)
    rotation_x = Column(Float, default=0.0)
    rotation_y = Column(Float, default=0.0)
    rotation_z = Column(Float, default=0.0)
    scale = Column(Float, default=1.0)
    parameters = Column(Text, default="{}")  # JSON string for extra params

    experiment = relationship("ExperimentTable", back_populates="equipment")
