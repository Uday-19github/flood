import joblib

model = joblib.load("models/flood_model.pkl")

def predict_flood(data):
    """
    data = [Rainfall, Elevation, Slope, distance, duration, time]
    """
    prediction = model.predict([data])[0]
    probability = model.predict_proba([data])[0][1]
    return prediction, probability

# Example manual input
sample_data = [180, 250, 15, 3.5, 6, 14]

result, risk = predict_flood(sample_data)

if result == 1:
    print(f"⚠️ Flood Risk Detected ({risk*100:.2f}%)")
else:
    print("✅ No Flood Risk")
