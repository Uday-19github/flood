import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

# Load dataset
data = pd.read_csv("data/flood_dataset_classification.csv")

# ---------------- FEATURE SELECTION ----------------
features = [
    "Rainfall",
    "Elevation",
    "Slope",
    "distance",
    "duration",
    "time"
]

target = "occured"

X = data[features]
y = data[target]

# ---------------- TRAIN-TEST SPLIT ----------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# ---------------- MODEL ----------------
model = RandomForestClassifier(
    n_estimators=150,
    max_depth=12,
    random_state=42
)

model.fit(X_train, y_train)

# ---------------- EVALUATION ----------------
y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print(f"Flood Prediction Accuracy: {accuracy * 100:.2f}%")

# ---------------- SAVE MODEL ----------------
joblib.dump(model, "models/flood_model.pkl")
print("✅ Flood model saved successfully")
