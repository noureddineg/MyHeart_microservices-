from bson import ObjectId
from datetime import datetime
from typing import List, Optional
from app.database.connection import get_database
from app.models.rapport_labo import RapportLabo, RapportLaboCreate, RapportLaboUpdate

class LaboService:

    @staticmethod
    def _get_collection():
        db = get_database()
        return db["rapports_labo"]

    @classmethod
    async def create_rapport(cls, data: RapportLaboCreate) -> dict:
        collection = cls._get_collection()
        rapport = data.model_dump()
        rapport["statut"] = "EN_ATTENTE"
        rapport["resultats"] = []
        rapport["createdAt"] = datetime.now()
        rapport["updatedAt"] = datetime.now()
        result = await collection.insert_one(rapport)
        created = await collection.find_one({"_id": result.inserted_id})
        created["_id"] = str(created["_id"])
        return created

    @classmethod
    async def get_rapport_by_id(cls, rapport_id: str) -> Optional[dict]:
        collection = cls._get_collection()
        if not ObjectId.is_valid(rapport_id):
            return None
        rapport = await collection.find_one({"_id": ObjectId(rapport_id)})
        if rapport:
            rapport["_id"] = str(rapport["_id"])
        return rapport

    @classmethod
    async def get_rapports_by_patient(cls, patient_id: int) -> List[dict]:
        collection = cls._get_collection()
        rapports = []
        async for r in collection.find({"patientId": patient_id}).sort("createdAt", -1):
            r["_id"] = str(r["_id"])
            rapports.append(r)
        return rapports

    @classmethod
    async def get_all_rapports(cls) -> List[dict]:
        collection = cls._get_collection()
        rapports = []
        async for r in collection.find().sort("createdAt", -1):
            r["_id"] = str(r["_id"])
            rapports.append(r)
        return rapports

    @classmethod
    async def update_rapport(cls, rapport_id: str, data: RapportLaboUpdate) -> Optional[dict]:
        collection = cls._get_collection()
        if not ObjectId.is_valid(rapport_id):
            return None
        update_data = {k: v for k, v in data.model_dump().items() if v is not None}
        update_data["updatedAt"] = datetime.now()
        await collection.update_one(
            {"_id": ObjectId(rapport_id)},
            {"$set": update_data}
        )
        updated = await collection.find_one({"_id": ObjectId(rapport_id)})
        if updated:
            updated["_id"] = str(updated["_id"])
        return updated

    @classmethod
    async def delete_rapport(cls, rapport_id: str) -> bool:
        collection = cls._get_collection()
        if not ObjectId.is_valid(rapport_id):
            return False
        result = await collection.delete_one({"_id": ObjectId(rapport_id)})
        return result.deleted_count > 0
