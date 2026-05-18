from fastapi import APIRouter
from database import history_collection

router = APIRouter()

@router.post("/save-history")
def save_history(data: dict):

    history_collection.insert_one(data)

    return {
        "message": "History saved"
    }

@router.get("/history/{email}")
def get_history(email: str):

    history = list(
        history_collection.find(
            {"email": email},
            {"_id": 0}
        )
    )

    return history