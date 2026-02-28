from motor.motor_asyncio import AsyncIOMotorClient
from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    mongo_url: str = "mongodb://labo_user:labo_pass@localhost:27017/labo_db?authSource=admin"
    auth_service_url: str = "http://localhost:8080"

    class Config:
        env_file = ".env"

settings = Settings()

client: Optional[AsyncIOMotorClient] = None

async def connect_to_mongo():
    global client
    client = AsyncIOMotorClient(settings.mongo_url)
    print("Connecté à MongoDB")

async def close_mongo_connection():
    global client
    if client:
        client.close()
        print("Connexion MongoDB fermée")

def get_database():
    return client["labo_db"]
