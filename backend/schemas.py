from pydantic import BaseModel
from typing import Optional
from datetime import datetime


# ── Equipment Schemas ──

class EquipmentBase(BaseModel):
    type: str
    name: str
    position_x: float = 0.0
    position_y: float = 0.0
    position_z: float = 0.0
    rotation_x: float = 0.0
    rotation_y: float = 0.0
    rotation_z: float = 0.0
    scale: float = 1.0
    parameters: str = "{}"


class EquipmentCreate(EquipmentBase):
    pass


class EquipmentUpdate(BaseModel):
    name: Optional[str] = None
    position_x: Optional[float] = None
    position_y: Optional[float] = None
    position_z: Optional[float] = None
    rotation_x: Optional[float] = None
    rotation_y: Optional[float] = None
    rotation_z: Optional[float] = None
    scale: Optional[float] = None
    parameters: Optional[str] = None


class EquipmentResponse(EquipmentBase):
    id: int
    experiment_id: int

    class Config:
        from_attributes = True


# ── Experiment Table Schemas ──

class ExperimentBase(BaseModel):
    name: str = "Untitled Experiment"
    width: float = 1200.0
    depth: float = 600.0
    height: float = 50.0


class ExperimentCreate(ExperimentBase):
    pass


class ExperimentUpdate(BaseModel):
    name: Optional[str] = None
    width: Optional[float] = None
    depth: Optional[float] = None
    height: Optional[float] = None


class ExperimentResponse(ExperimentBase):
    id: int
    created_at: datetime
    updated_at: datetime
    equipment: list[EquipmentResponse] = []

    class Config:
        from_attributes = True


class ExperimentListResponse(ExperimentBase):
    id: int
    created_at: datetime
    equipment_count: int = 0

    class Config:
        from_attributes = True
