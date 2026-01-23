import pandas as pd
import joblib
import re
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# ---------------- LOAD DATA ----------------
data = pd.read_csv("data/cyclone_dataset_classification.csv")

# ---------------- CLEAN COLUMN NAMES ----------------
data.columns = data.columns.str.strip()

# ---------------- COLUMNS TO CLEAN ----------------
columns_to_clean = [
    "Wind",
    "Pressure",
    "Humidity(%)",
    "Temperature(°C)",
    "Visibility(km)",
    "Precipitation(mm)",
    "SST(°C)",
    "Storm Surge(m)",
    "Wave Height(m)",
    "Air Density( kg/m³)"
]

# ---------------- CLEAN DATA ----------------
for col in columns_to_clean:
    # Remove non-numeric characters (%, km, m, °C, etc.)
    data[col] = (
        data[col]
        .astype(str)
        .str.replace(r"[^0-9.\-]", "", regex=True)
    )
    data[col] = pd.to_numeric(data[col], errors="coerce")

# ---------------- DROP MISSING VALUES ----------------
data = data.dropna()

# ---------------- FEATURE SELECTION ----------------
X = data[columns_to_clean]
y = data["Type"]   # Target column

# ---------------- TRAIN TEST SPLIT ----------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ---------------- MODEL ----------------
model = RandomForestClassifier(
    n_estimators=200,
    max_depth=14,
    random_state=42
)

model.fit(X_train, y_train)

# ---------------- EVALUATION ----------------
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print(f"✅ Cyclone Prediction Accuracy: {accuracy * 100:.2f}%")

# ---------------- SAVE MODEL ----------------
joblib.dump(model, "models/cyclone_model.pkl")
print("✅ Cyclone model saved successfully")
