import pandas as pd

heart_df = pd.read_csv("datasets/heart.csv")

print("HEART COLUMNS:")
print(heart_df.columns)

print("\n")

kidney_df = pd.read_csv("datasets/kidney_disease.csv")

print("KIDNEY COLUMNS:")
print(kidney_df.columns)