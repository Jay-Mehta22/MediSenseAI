import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# LOAD DATASET

df = pd.read_csv("datasets/kidney_disease.csv")

# CLEAN TARGET

df["classification"] = df["classification"].str.strip()

df["classification"] = df["classification"].map({
    "ckd": 1,
    "notckd": 0
})

# SELECT FEATURES

features = [
    "age",
    "bp",
    "sg",
    "al",
    "su",
    "bgr",
    "bu",
    "sc"
]

# CLEAN NUMERIC

for column in features:

    df[column] = pd.to_numeric(
        df[column],
        errors="coerce"
    )

# FILL NULLS

df[features] = df[features].fillna(
    df[features].mean()
)

df["classification"] = df["classification"].fillna(0)

# FEATURES + TARGET

X = df[features]

y = df["classification"]

# SPLIT

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# MODEL

model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)

model.fit(X_train, y_train)

# TEST

predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print(f"Kidney Model Accuracy: {accuracy * 100:.2f}%")

# SAVE

joblib.dump(
    model,
    "models/kidney.pkl"
)

print("Kidney model saved successfully")