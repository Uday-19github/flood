import { useState } from "react";
import { predictFlood } from "../services/api";
import RiskCard from "../components/RiskCard";
import ChartPanel from "../components/ChartPanel";
import MapView from "../components/MapView";
import AlertPopup from "../components/AlertPopup";

export default function Flood() {
  const [form, setForm] = useState({
    rainfall: 100,
    distance: 3,
    duration: 6,
    elevation: 200,
    slope: 10,
    time: 12,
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
      const res = await predictFlood(form);
      setProb(res.data.probability);
    } catch {
      setError("Backend not responding");
    } finally {
      setLoading(false);
    }
  }

  const fieldLabels = {
    rainfall: "Rainfall (mm)",
    distance: "Distance (km)",
    duration: "Duration (hours)",
    elevation: "Elevation (m)",
    slope: "Slope (degrees)",
    time: "Time (hours)",
  };

  return (
    <>
      <div className="card">
        <div className="page-header">
          <span style={{ fontSize: '2rem' }}>🌊</span>
          <h2>Flood Detection System</h2>
        </div>
        <p className="page-description">
          Assess flood risk using environmental sensor data for proactive disaster management.
        </p>

        <fieldset className="form-section">
          <legend>Input Parameters</legend>
          {Object.entries(form).map(([k, v]) => (
            <div key={k} className="input-group">
              <label htmlFor={k} className="input-label">
                {fieldLabels[k as keyof typeof fieldLabels] || k.charAt(0).toUpperCase() + k.slice(1)}:
              </label>
              <input
                id={k}
                name={k}
                value={v}
                type="number"
                className="input"
                onChange={handleChange}
              />
            </div>
          ))}
        </fieldset>

        <button className="btn" onClick={analyze} disabled={loading}>
          Analyze Flood Risk
        </button>

        {loading && <div className="loading">Analyzing flood data...</div>}
        {error && <div className="error">{error}</div>}
      </div>

      {prob !== null && (
        <div className="results-section">
          <h3>Analysis Results</h3>
          <div className="grid">
            <RiskCard title="Flood Risk" probability={prob} />
            <ChartPanel label="Flood Risk Trend" value={prob} />
            <MapView lat={17.385} lon={78.4867} />
          </div>

          {prob > 0.7 && (
            <AlertPopup
              message="⚠️ HIGH FLOOD RISK AREA – Immediate Action Required!"
              onClose={() => setProb(null)}
            />
          )}
        </div>
      )}
    </>
  );
}
