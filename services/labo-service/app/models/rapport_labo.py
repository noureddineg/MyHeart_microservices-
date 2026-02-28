from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
from bson import ObjectId

class PyObjectId(str):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return str(v)

class StatutAnalyse(str, Enum):
    EN_ATTENTE = "EN_ATTENTE"
    EN_COURS = "EN_COURS"
    TERMINEE = "TERMINEE"
    VALIDE = "VALIDE"

class ResultatAnalyse(BaseModel):
    parametre: str
    valeur: Any
    unite: Optional[str] = None
    valeurNormaleMin: Optional[float] = None
    valeurNormaleMax: Optional[float] = None
    interpretation: Optional[str] = None
    anormal: bool = False

class RapportLabo(BaseModel):
    id: Optional[str] = Field(default=None, alias="_id")
    patientId: int
    medecinId: int
    rendezVousId: Optional[int] = None
    typeAnalyse: str
    description: Optional[str] = None
    statut: StatutAnalyse = StatutAnalyse.EN_ATTENTE
    resultats: List[ResultatAnalyse] = []
    datePrelevement: Optional[datetime] = None
    dateAnalyse: Optional[datetime] = None
    commentairesTechnicien: Optional[str] = None
    commentairesMedecin: Optional[str] = None
    metadata: Dict[str, Any] = {}
    createdAt: datetime = Field(default_factory=datetime.now)
    updatedAt: datetime = Field(default_factory=datetime.now)

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class RapportLaboCreate(BaseModel):
    patientId: int
    medecinId: int
    rendezVousId: Optional[int] = None
    typeAnalyse: str
    description: Optional[str] = None
    datePrelevement: Optional[datetime] = None
    metadata: Dict[str, Any] = {}

class RapportLaboUpdate(BaseModel):
    statut: Optional[StatutAnalyse] = None
    resultats: Optional[List[ResultatAnalyse]] = None
    dateAnalyse: Optional[datetime] = None
    commentairesTechnicien: Optional[str] = None
    commentairesMedecin: Optional[str] = None
