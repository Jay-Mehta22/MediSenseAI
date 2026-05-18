from fastapi import APIRouter, HTTPException
from database import users_collection

from passlib.context import CryptContext

router = APIRouter()

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

@router.post("/signup")
def signup(data: dict):

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:

        raise HTTPException(
            status_code=400,
            detail="All fields required"
        )

    existing_user = users_collection.find_one({
        "email": email
    })

    if existing_user:

        raise HTTPException(
            status_code=400,
            detail="User already exists"
        )

    hashed_password = pwd_context.hash(password)

    user = {
        "name": name,
        "email": email,
        "password": hashed_password
    }

    users_collection.insert_one(user)

    return {
        "message": "Signup successful"
    }

@router.post("/login")
def login(data: dict):

    email = data.get("email")
    password = data.get("password")

    user = users_collection.find_one({
        "email": email
    })

    if not user:

        raise HTTPException(
            status_code=400,
            detail="Invalid email"
        )

    valid_password = pwd_context.verify(
        password,
        user["password"]
    )

    if not valid_password:

        raise HTTPException(
            status_code=400,
            detail="Invalid password"
        )

    return {
        "message": "Login successful",
        "name": user["name"],
        "email": user["email"]
    }