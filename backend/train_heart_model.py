import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score

# COLUMN NAMES

columns = [
    "age",
    "sex",
    "cp",
    "trestbps",
    "chol",
    "fbs",
    "restecg",
    "thalach",
    "exang",
    "oldpeak",
    "slope",
    "ca",
    "thal",
    "target"
]

# LOAD DATASET

df = pd.read_csv(
    "datasets/heart.csv",
    names=columns
)
print(df.head())

print(df.shape)

print(df["target"].value_counts())

# FEATURES

X = df[[
    "age",
    "sex",
    "cp",
    "trestbps",
    "chol",
    "fbs",
    "thalach",
    "exang"
]]

# TARGET

y = df["target"]

# SCALE

scaler = StandardScaler()

X_scaled = scaler.fit_transform(X)

# SPLIT

X_train, X_test, y_train, y_test = train_test_split(
    X_scaled,
    y,
    test_size=0.2,
    random_state=42
)

# MODEL

model = LogisticRegression(
    max_iter=1000
)

model.fit(X_train, y_train)

# TEST

predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print(f"Heart Model Accuracy: {accuracy * 100:.2f}%")

# SAVE MODEL

joblib.dump(
    model,
    "models/heart_model.pkl"
)

# SAVE SCALER

joblib.dump(
    scaler,
    "models/heart_scaler.pkl"
)

print("Heart model saved successfully")