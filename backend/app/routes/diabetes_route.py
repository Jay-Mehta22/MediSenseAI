from fastapi import APIRouter
from app.schemas.diabetes_schema import DiabetesInput
import joblib
import numpy as np

router = APIRouter()

model = joblib.load("models/diabetes_model.pkl")

@router.post("/predict/diabetes")
def predict_diabetes(data: DiabetesInput):

    input_data = np.array([[
        data.pregnancies,
        data.glucose,
        data.blood_pressure,
        data.skin_thickness,
        data.insulin,
        data.bmi,
        data.diabetes_pedigree_function,
        data.age
    ]])

    prediction = model.predict(input_data)[0]

    probability = 0

    if hasattr(model, "predict_proba"):
        probability = float(model.predict_proba(input_data)[0][1]) * 100

    risk_level = "Low"

    if probability > 70:
        risk_level = "High"
    elif probability > 40:
        risk_level = "Moderate"

    return {
        "prediction": int(prediction),
        "probability": round(probability, 2),
        "risk_level": risk_level
    }
