import { useState } from "react";
import { predictCyclone } from "../services/api";
import RiskCard from "../components/RiskCard";
import ChartPanel from "../components/ChartPanel";
import MapView from "../components/MapView";
import AlertPopup from "../components/AlertPopup";

export default function Cyclone() {
  const [form, setForm] = useState({
    wind: 120,
    pressure: 980,
    humidity: 85,
    temperature: 29,
    visibility: 5,
    precipitation: 120,
    sst: 30,
    storm_surge: 3,
    wave_height: 6,
    air_density: 1.2,
  });

  const [prob, setProb] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: Number(e.target.value) });

  async function analyze() {
    try {
      setLoading(true);
      setError("");
      const res = await predictCyclone(form);
      setProb(res.data.probability);
    } catch {
      setError("Backend not responding");
    } finally {
      setLoading(false);
    }
  }

  const fieldLabels = {
    wind: "Wind Speed (km/h)",
    pressure: "Pressure (hPa)",
    humidity: "Humidity (%)",
    temperature: "Temperature (°C)",
    visibility: "Visibility (km)",
    precipitation: "Precipitation (mm)",
    sst: "Sea Surface Temperature (°C)",
    storm_surge: "Storm Surge (m)",
    wave_height: "Wave Height (m)",
    air_density: "Air Density (kg/m³)",
  };

  return (
    <>
      <div className="card">
        <div className="page-header">
          <span style={{ fontSize: '2rem' }}>🌀</span>
          <h2>Cyclone Detection System</h2>
        </div>
        <p className="page-description">
          Evaluate cyclone risk by analyzing atmospheric and oceanic sensor data for early warning systems.
        </p>

        <fieldset className="form-section">
          <legend>Input Parameters</legend>
          {Object.entries(form).map(([key, value]) => (
            <div key={key} className="input-group">
              <label htmlFor={key} className="input-label">
                {fieldLabels[key as keyof typeof fieldLabels] || key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ')}:
              </label>
              <input
                id={key}
                name={key}
                type="number"
                value={value}
                className="input"
                onChange={handleChange}
              />
            </div>
          ))}
        </fieldset>

        <button className="btn" onClick={analyze} disabled={loading}>
          Analyze Cyclone Risk
        </button>

        {loading && <div className="loading">Analyzing cyclone data...</div>}
        {error && <div className="error">{error}</div>}
      </div>

      {prob !== null && (
        <div className="results-section">
          <h3>Analysis Results</h3>
          <div className="grid">
            <RiskCard title="Cyclone Risk" probability={prob} />
            <ChartPanel label="Cyclone Risk Trend" value={prob} />
            <MapView lat={15.9129} lon={79.74} />
          </div>
        </div>
      )}
    </>
  );
}
