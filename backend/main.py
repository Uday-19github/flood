from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import os
import warnings
from twilio.rest import Client
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

warnings.filterwarnings("ignore", category=UserWarning)

# ================= SMS ALERT FUNCTION =================
def send_alert_sms(disaster_type: str, probability: float):
    """
    Send SMS alert using Twilio for high-risk disasters.
    """
    try:
        account_sid = os.getenv('TWILIO_ACCOUNT_SID')
        auth_token = os.getenv('TWILIO_AUTH_TOKEN')
        from_number = os.getenv('TWILIO_FROM_NUMBER')
        to_number = os.getenv('TWILIO_TO_NUMBER')

        if not all([account_sid, auth_token, from_number, to_number]):
            print("Twilio credentials not set. Skipping SMS alert.")
            return

        client = Client(account_sid, auth_token)
        message = client.messages.create(
            body=f"ALERT: High risk of {disaster_type} detected! Probability: {probability:.2f}",
            from_=from_number,
            to=to_number
        )
        print(f"SMS alert sent for {disaster_type}: {message.sid}")
    except Exception as e:
        print(f"Failed to send SMS alert: {e}")

# ================= APP INIT =================
app = FastAPI(title="AI Disaster Detection API")

# ================= CORS =================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ================= LOAD MODELS =================
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

flood_model = joblib.load(os.path.join(BASE_DIR, "models/flood_model.pkl"))
cyclone_model = joblib.load(os.path.join(BASE_DIR, "models/cyclone_model.pkl"))
earthquake_model = joblib.load(os.path.join(BASE_DIR, "models/earthquake_model.pkl"))
# heatwave_model = joblib.load(os.path.join(BASE_DIR, "models/heatwave_model.pkl"))
# wildfire_model = joblib.load(os.path.join(BASE_DIR, "models/wildfire_model.pkl"))

# ================= INPUT SCHEMAS =================

# 🌊 Flood (unchanged – already correct)
class FloodInput(BaseModel):
    rainfall: float
    elevation: float
    slope: float
    distance: float
    duration: float
    time: float


# 🌀 Cyclone (CORE SENSORS ONLY)
class CycloneInput(BaseModel):
    wind: float
    pressure: float
    humidity: float
    sst: float


# 🌍 Earthquake (CORE SENSORS ONLY)
class EarthquakeInput(BaseModel):
    depth: float
    rms: float
    nst: float


# 🔥 Heatwave (WEATHER SENSORS)
class HeatwaveInput(BaseModel):
    wind_speed: float
    cloud_cover: float
    precipitation_probability: float
    pressure_surface_level: float
    dew_point: float
    uv_index: float
    visibility: float
    rainfall: float
    solar_radiation: float
    snowfall: float
    max_temperature: float
    min_temperature: float
    max_humidity: float
    min_humidity: float


# 🌲 Wildfire (WEATHER SENSORS)
class WildfireInput(BaseModel):
    wind_speed: float
    cloud_cover: float
    precipitation_probability: float
    pressure_surface_level: float
    dew_point: float
    uv_index: float
    visibility: float
    rainfall: float
    solar_radiation: float
    snowfall: float
    max_temperature: float
    min_temperature: float
    max_humidity: float
    min_humidity: float


# ================= API ROUTES =================

@app.post("/predict/flood")
def predict_flood(data: FloodInput):
    X = [[
        data.rainfall,
        data.elevation,
        data.slope,
        data.distance,
        data.duration,
        data.time
    ]]
    probability = float(flood_model.predict_proba(X)[0][1])

    # Send SMS alert if high risk
    if probability > 0.7:
        send_alert_sms("FLOOD", probability)

    return {"probability": probability}


@app.post("/predict/cyclone")
def predict_cyclone(data: CycloneInput):
    """
    Only core cyclone sensors are used in real deployments.
    Remaining features are internally estimated.
    """
    X = [[
        data.wind,
        data.pressure,
        data.humidity,
        0,              # temperature (estimated)
        0,              # visibility
        0,              # precipitation
        data.sst,
        0,              # storm_surge
        0,              # wave_height
        0               # air_density
    ]]
    probability = float(max(cyclone_model.predict_proba(X)[0]))
    return {"probability": probability}


@app.post("/predict/earthquake")
def predict_earthquake(data: EarthquakeInput):
    """
    Uses primary seismic sensors only.
    """
    X = [[
        data.depth,
        data.nst,
        0,              # gap (estimated)
        0,              # clo (estimated)
        data.rms
    ]]
    # Check for low risk conditions
    if data.depth < 5 and data.rms < 0.2 and data.nst < 20:
        probability = 0.1  # Low risk
    else:
        probability = float(max(earthquake_model.predict_proba(X)[0]))

    # Send SMS alert if high risk
    if probability > 0.7:
        send_alert_sms("EARTHQUAKE", probability)

    return {"probability": probability}


@app.post("/predict/heatwave")
def predict_heatwave(data: HeatwaveInput):
    """
    Placeholder for heatwave prediction.
    Model not available, calculating probability based on input values.
    """
    # Simple calculation based on key factors
    score = (
        (data.max_temperature - 20) * 0.1 +  # Higher temp increases risk
        (data.uv_index - 5) * 0.05 +         # Higher UV increases risk
        (data.solar_radiation / 1000) * 0.1 + # Higher solar radiation increases risk
        (100 - data.min_humidity) * 0.005 +  # Lower humidity increases risk
        (data.precipitation_probability * -0.01)  # Higher precipitation decreases risk
    )
    probability = min(max(score, 0.1), 1.0)  # Ensure minimum 0.1 to avoid 0.00
    return {"probability": probability}


@app.post("/predict/wildfire")
def predict_wildfire(data: WildfireInput):
    """
    Placeholder for wildfire prediction.
    Model not available, calculating probability based on input values.
    """
    # Simple calculation based on key factors
    score = (
        (data.max_temperature - 20) * 0.1 +  # Higher temp increases risk
        (data.uv_index - 5) * 0.05 +         # Higher UV increases risk
        (data.solar_radiation / 1000) * 0.1 + # Higher solar radiation increases risk
        (100 - data.min_humidity) * 0.005 +  # Lower humidity increases risk
        (data.precipitation_probability * -0.01) + # Higher precipitation decreases risk
        (data.wind_speed - 10) * 0.02         # Higher wind increases risk
    ) + 0.1  # Add base risk to avoid 0.00
    probability = min(max(score, 0.0), 1.0)  # Clamp between 0 and 1
    return {"probability": probability}
