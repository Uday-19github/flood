import { useState, useEffect } from "react";
import Flood from "./pages/Flood";
import Cyclone from "./pages/Cyclone";
import Earthquake from "./pages/Earthquake";

export default function App() {
  const [page, setPage] = useState<"flood" | "cyclone" | "earthquake">("flood");

  useEffect(() => {
    document.body.className = page;
  }, [page]);

  return (
    <div className="app">
      <header>
        <h1>AI Disaster Detection System</h1>
        <p>Sensor-based AI prediction · GIS visualization · Early alerts</p>

        <div className="nav">
          <button className={page === "flood" ? "active" : ""} onClick={() => setPage("flood")}>
            Flood
          </button>
          <button className={page === "cyclone" ? "active" : ""} onClick={() => setPage("cyclone")}>
            Cyclone
          </button>
          <button className={page === "earthquake" ? "active" : ""} onClick={() => setPage("earthquake")}>
            Earthquake
          </button>
        </div>
      </header>

      {page === "flood" && <Flood />}
      {page === "cyclone" && <Cyclone />}
      {page === "earthquake" && <Earthquake />}
    </div>
  );
}
