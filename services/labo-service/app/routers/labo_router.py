from fastapi import APIRouter, HTTPException, status
from typing import List
from app.models.rapport_labo import RapportLaboCreate, RapportLaboUpdate
from app.services.labo_service import LaboService

router = APIRouter(prefix="/api/rapports", tags=["rapports"])

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_rapport(data: RapportLaboCreate):
    return await LaboService.create_rapport(data)

@router.get("/")
async def get_all_rapports():
    return await LaboService.get_all_rapports()

@router.get("/{rapport_id}")
async def get_rapport(rapport_id: str):
    rapport = await LaboService.get_rapport_by_id(rapport_id)
    if not rapport:
        raise HTTPException(status_code=404, detail="Rapport non trouvé")
    return rapport

@router.get("/patient/{patient_id}")
async def get_rapports_by_patient(patient_id: int):
    return await LaboService.get_rapports_by_patient(patient_id)

@router.put("/{rapport_id}")
async def update_rapport(rapport_id: str, data: RapportLaboUpdate):
    rapport = await LaboService.update_rapport(rapport_id, data)
    if not rapport:
        raise HTTPException(status_code=404, detail="Rapport non trouvé")
    return rapport

@router.delete("/{rapport_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_rapport(rapport_id: str):
    deleted = await LaboService.delete_rapport(rapport_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Rapport non trouvé")
