from pydantic import BaseModel

class KidneyInput(BaseModel):

    age: float

    blood_pressure: float

    specific_gravity: float

    albumin: float

    sugar: float

    blood_glucose_random: float

    blood_urea: float

    serum_creatinine: float