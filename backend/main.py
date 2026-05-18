from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.diabetes_route import router as diabetes_router
from app.routes.heart_route import router as heart_router
from app.routes.kidney_route import router as kidney_router
from app.routes.auth_route import router as auth_router
from app.routes.history_route import router as history_router

app = FastAPI(
    title="MediSense AI API",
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

# ROUTES

app.include_router(diabetes_router)
app.include_router(heart_router)
app.include_router(kidney_router)
app.include_router(auth_router)
app.include_router(history_router)

@app.get("/")
def root():
    return {
        "message": "Backend Running"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }