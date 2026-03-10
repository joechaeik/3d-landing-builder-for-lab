from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from routers.experiment import router as experiment_router

# Create all tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="3D Lab Experiment Builder API",
    description="API for managing lab experiment table setups with 3D equipment placement",
    version="1.0.0",
)

# CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(experiment_router)


@app.get("/")
def root():
    return {"message": "3D Lab Experiment Builder API", "docs": "/docs"}
