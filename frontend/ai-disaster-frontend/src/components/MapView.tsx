import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

type Props = {
  lat: number;
  lon: number;
};

export default function MapView({ lat, lon }: Props) {
  const [placeName, setPlaceName] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlaceName = async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`,
          {
            headers: {
              'User-Agent': 'AI-Disaster-Frontend/1.0'
            }
          }
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const name = data.display_name || "Unknown Location";
        setPlaceName(name);
      } catch (error) {
        console.error("Error fetching place name:", error);
        setPlaceName("Unknown Location");
      }
    };

    fetchPlaceName();
  }, [lat, lon]);

  return (
    <div className="map-container">
      <MapContainer center={[lat, lon]} zoom={6} style={{ height: "100%" }}>
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[lat, lon]}>
          <Popup>
            <strong>⚠️ Risk Area</strong>
            <br />
            Place: {placeName || "Loading..."}
            <br />
            Latitude: {lat}
            <br />
            Longitude: {lon}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
