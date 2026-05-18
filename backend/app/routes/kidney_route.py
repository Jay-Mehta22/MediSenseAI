from fastapi import APIRouter

from app.schemas.kidney_schema import KidneyInput

import joblib
import numpy as np

router = APIRouter()

model = joblib.load("models/kidney.pkl")

@router.post("/predict/kidney")
def predict_kidney(data: KidneyInput):

    input_data = np.array([[
        data.age,
        data.blood_pressure,
        data.specific_gravity,
        data.albumin,
        data.sugar,
        data.blood_glucose_random,
        data.blood_urea,
        data.serum_creatinine
    ]])

    prediction = model.predict(input_data)[0]

    probability = 0

    if hasattr(model, "predict_proba"):

        probability = float(
            model.predict_proba(input_data)[0][1]
        ) * 100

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