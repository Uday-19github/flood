import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# ---------------- LOAD DATA (AUTO-DETECT SEPARATOR) ----------------
data = pd.read_csv(
    "data/Earthquake_Data.csv",
    sep=None,
    engine="python"
)

# ---------------- CLEAN COLUMN NAMES ----------------
data.columns = data.columns.str.strip()

print("Detected Columns:")
for col in data.columns:
    print(col)

# ---------------- FEATURE SELECTION ----------------
features = [
    "Depth",
    "Nst",
    "Gap",
    "Clo",
    "RMS"
]

# ---------------- TARGET CREATION ----------------
# Earthquake risk: 1 if Magnitude >= 4.0 else 0
data["quake_risk"] = data["Mag"].astype(float).apply(
    lambda x: 1 if x >= 4.0 else 0
)

X = data[features]
y = data["quake_risk"]

# ---------------- TRAIN TEST SPLIT ----------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ---------------- MODEL ----------------
model = RandomForestClassifier(
    n_estimators=200,
    max_depth=12,
    random_state=42
)

model.fit(X_train, y_train)

# ---------------- EVALUATION ----------------
accuracy = accuracy_score(y_test, model.predict(X_test))
print(f"✅ Earthquake Prediction Accuracy: {accuracy * 100:.2f}%")

# ---------------- SAVE MODEL ----------------
joblib.dump(model, "models/earthquake_model.pkl")
print("✅ Earthquake model saved successfully")
