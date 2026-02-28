from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.connection import connect_to_mongo, close_mongo_connection
from app.routers.labo_router import router

app = FastAPI(
    title="MyHeart Labo Service",
    description="Service de gestion des analyses et rapports de laboratoire",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database events
@app.on_event("startup")
async def startup_event():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_event():
    await close_mongo_connection()

# Routes
app.include_router(router)

@app.get("/health")
async def health_check():
    return {"status": "Labo Service is running", "version": "1.0.0"}
