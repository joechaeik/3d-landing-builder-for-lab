from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import ExperimentTable, Equipment
from schemas import (
    ExperimentCreate, ExperimentUpdate, ExperimentResponse, ExperimentListResponse,
    EquipmentCreate, EquipmentUpdate, EquipmentResponse,
)

router = APIRouter(prefix="/api/experiments", tags=["experiments"])


# ── Experiment CRUD ──

@router.get("/", response_model=list[ExperimentListResponse])
def list_experiments(db: Session = Depends(get_db)):
    experiments = db.query(ExperimentTable).all()
    result = []
    for exp in experiments:
        data = ExperimentListResponse(
            id=exp.id,
            name=exp.name,
            width=exp.width,
            depth=exp.depth,
            height=exp.height,
            created_at=exp.created_at,
            equipment_count=len(exp.equipment),
        )
        result.append(data)
    return result


@router.post("/", response_model=ExperimentResponse, status_code=201)
def create_experiment(data: ExperimentCreate, db: Session = Depends(get_db)):
    experiment = ExperimentTable(**data.model_dump())
    db.add(experiment)
    db.commit()
    db.refresh(experiment)
    return experiment


@router.get("/{experiment_id}", response_model=ExperimentResponse)
def get_experiment(experiment_id: int, db: Session = Depends(get_db)):
    experiment = db.query(ExperimentTable).filter(ExperimentTable.id == experiment_id).first()
    if not experiment:
        raise HTTPException(status_code=404, detail="Experiment not found")
    return experiment


@router.put("/{experiment_id}", response_model=ExperimentResponse)
def update_experiment(experiment_id: int, data: ExperimentUpdate, db: Session = Depends(get_db)):
    experiment = db.query(ExperimentTable).filter(ExperimentTable.id == experiment_id).first()
    if not experiment:
        raise HTTPException(status_code=404, detail="Experiment not found")
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(experiment, key, value)
    db.commit()
    db.refresh(experiment)
    return experiment


@router.delete("/{experiment_id}", status_code=204)
def delete_experiment(experiment_id: int, db: Session = Depends(get_db)):
    experiment = db.query(ExperimentTable).filter(ExperimentTable.id == experiment_id).first()
    if not experiment:
        raise HTTPException(status_code=404, detail="Experiment not found")
    db.delete(experiment)
    db.commit()


# ── Equipment CRUD ──

@router.post("/{experiment_id}/equipment", response_model=EquipmentResponse, status_code=201)
def add_equipment(experiment_id: int, data: EquipmentCreate, db: Session = Depends(get_db)):
    experiment = db.query(ExperimentTable).filter(ExperimentTable.id == experiment_id).first()
    if not experiment:
        raise HTTPException(status_code=404, detail="Experiment not found")
    equipment = Equipment(experiment_id=experiment_id, **data.model_dump())
    db.add(equipment)
    db.commit()
    db.refresh(equipment)
    return equipment


@router.put("/{experiment_id}/equipment/{equipment_id}", response_model=EquipmentResponse)
def update_equipment(experiment_id: int, equipment_id: int, data: EquipmentUpdate, db: Session = Depends(get_db)):
    equipment = (
        db.query(Equipment)
        .filter(Equipment.id == equipment_id, Equipment.experiment_id == experiment_id)
        .first()
    )
    if not equipment:
        raise HTTPException(status_code=404, detail="Equipment not found")
    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(equipment, key, value)
    db.commit()
    db.refresh(equipment)
    return equipment


@router.delete("/{experiment_id}/equipment/{equipment_id}", status_code=204)
def delete_equipment(experiment_id: int, equipment_id: int, db: Session = Depends(get_db)):
    equipment = (
        db.query(Equipment)
        .filter(Equipment.id == equipment_id, Equipment.experiment_id == experiment_id)
        .first()
    )
    if not equipment:
        raise HTTPException(status_code=404, detail="Equipment not found")
    db.delete(equipment)
    db.commit()
