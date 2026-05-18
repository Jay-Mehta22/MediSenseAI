from fastapi import APIRouter
from pydantic import BaseModel

import joblib
import numpy as np

router = APIRouter()

# LOAD MODEL + SCALER

model = joblib.load("models/heart_model.pkl")

scaler = joblib.load("models/heart_scaler.pkl")

# SCHEMA

class HeartInput(BaseModel):

    age: float
    sex: float
    cp: float
    trestbps: float
    chol: float
    fbs: float
    thalach: float
    exang: float

# ROUTE

@router.post("/predict/heart")
def predict_heart(data: HeartInput):

    input_data = np.array([[
        data.age,
        data.sex,
        data.cp,
        data.trestbps,
        data.chol,
        data.fbs,
        data.thalach,
        data.exang
    ]])

    scaled_data = scaler.transform(input_data)

    prediction = model.predict(scaled_data)[0]

    probability = 0

    if hasattr(model, "predict_proba"):

        probability = float(
            model.predict_proba(scaled_data)[0][1]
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