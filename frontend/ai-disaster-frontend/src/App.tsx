import { useState, useEffect } from "react";
import Flood from "./pages/Flood";
import Cyclone from "./pages/Cyclone";
import Earthquake from "./pages/Earthquake";
import Heatwave from "./pages/Heatwave";
import Wildfire from "./pages/Wildfire";

export default function App() {
  const [page, setPage] = useState<"flood" | "cyclone" | "earthquake" | "heatwave" | "wildfire">("flood");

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
          <button className={page === "heatwave" ? "active" : ""} onClick={() => setPage("heatwave")}>
            Heatwave
          </button>
          <button className={page === "wildfire" ? "active" : ""} onClick={() => setPage("wildfire")}>
            Wildfire
          </button>
        </div>
      </header>

      {page === "flood" && <Flood />}
      {page === "cyclone" && <Cyclone />}
      {page === "earthquake" && <Earthquake />}
      {page === "heatwave" && <Heatwave />}
      {page === "wildfire" && <Wildfire />}
    </div>
  );
}
