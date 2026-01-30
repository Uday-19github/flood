import { useState } from "react";
import { predictHeatwave } from "../services/api";
import RiskCard from "../components/RiskCard";
import ChartPanel from "../components/ChartPanel";
import MapView from "../components/MapView";
import AlertPopup from "../components/AlertPopup";

export default function Heatwave() {
  const [form, setForm] = useState({
    wind_speed: 14.3,
    cloud_cover: 33.55,
    precipitation_probability: 74.75,
    pressure_surface_level: 973.04,
    dew_point: 7.8,
    uv_index: 8.95,
    visibility: 7.4,
    rainfall: 44.15,
    solar_radiation: 879.01,
    snowfall: 0.0,
    max_temperature: 11.78,
    min_temperature: 9.73,
    max_humidity: 30.48,
    min_humidity: 22.61,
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
      const res = await predictHeatwave(form);
      setProb(res.data.probability);
    } catch {
      setError("Backend not responding");
    } finally {
      setLoading(false);
    }
  }

  const fieldLabels = {
    wind_speed: "Wind Speed (km/h)",
    cloud_cover: "Cloud Cover (%)",
    precipitation_probability: "Precipitation Probability (%)",
    pressure_surface_level: "Pressure Surface Level (hPa)",
    dew_point: "Dew Point (°C)",
    uv_index: "UV Index",
    visibility: "Visibility (km)",
    rainfall: "Rainfall (mm)",
    solar_radiation: "Solar Radiation (W/m²)",
    snowfall: "Snowfall (mm)",
    max_temperature: "Max Temperature (°C)",
    min_temperature: "Min Temperature (°C)",
    max_humidity: "Max Humidity (%)",
    min_humidity: "Min Humidity (%)",
  };

  return (
    <>
      <div className="card">
        <div className="page-header">
          <span style={{ fontSize: '2rem' }}>🔥</span>
          <h2>Heatwave Detection System</h2>
        </div>
        <p className="page-description">
          Assess heatwave risk by analyzing meteorological data for extreme temperature events.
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
          Analyze Heatwave Risk
        </button>

        {loading && <div className="loading">Analyzing heatwave data...</div>}
        {error && <div className="error">{error}</div>}
      </div>

      {prob !== null && (
        <div className="results-section">
          <h3>Analysis Results</h3>
          <div className="grid">
            <RiskCard title="Heatwave Risk" probability={prob} />
            <ChartPanel label="Heatwave Risk Trend" value={prob} />
            <MapView lat={32.7266} lon={74.857} />
          </div>
        </div>
      )}
    </>
  );
}
