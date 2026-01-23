import { useState } from "react";
import { predictEarthquake } from "../services/api";
import RiskCard from "../components/RiskCard";
import ChartPanel from "../components/ChartPanel";
import MapView from "../components/MapView";
import AlertPopup from "../components/AlertPopup";

export default function Earthquake() {
  const [form, setForm] = useState({
    depth: 10,
    rms: 0.8,
    nst: 50,
  });

  const [prob, setProb] = useState<number | null>(null);

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: Number(e.target.value) });

  async function analyze() {
    const res = await predictEarthquake(form);
    setProb(res.data.probability);
  }

  const fieldLabels = {
    depth: "Depth (km)",
    rms: "RMS (Root Mean Square)",
    nst: "Number of Stations",
  };

  return (
    <>
      <div className="card">
        <div className="page-header">
          <span style={{ fontSize: '2rem' }}>🌍</span>
          <h2>Earthquake Detection System</h2>
        </div>
        <p className="page-description">
          Monitor seismic activity and assess earthquake risk using geophysical sensor data.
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

        <button className="btn" onClick={analyze}>
          Analyze Earthquake Risk
        </button>
      </div>

      {prob !== null && (
        <div className="results-section">
          <h3>Analysis Results</h3>
          <div className="grid">
            <RiskCard title="Earthquake Risk" probability={prob} />
            <ChartPanel label="Seismic Risk Trend" value={prob} />
            <MapView lat={20.0} lon={78.0} />
          </div>

          {prob > 0.7 && (
            <AlertPopup
              message="🌍 HIGH EARTHQUAKE RISK – Evacuation Recommended!"
              onClose={() => setProb(null)}
            />
          )}
        </div>
      )}
    </>
  );
}
