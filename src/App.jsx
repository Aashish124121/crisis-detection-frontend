import { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./App.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function App() {
  const [message, setMessage] = useState("");
  const [location, setLocation] = useState(null);

  const handleEmergency = () => {
    if (!message) {
      alert("Please describe your emergency.");
      return;
    }

    if (!("geolocation" in navigator)) {
      alert("Geolocation is not supported in this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation([
          position.coords.latitude,
          position.coords.longitude,
        ]);
      },
      (error) => {
        alert("Could not get your location.");
        console.error(error);
      }
    );
  };

  const handleReset = () => {
    setLocation(null);
    setMessage("");
  };

  return (
    <div className="app">
      {!location ? (
        <>
          <h1>🚨 Crisis Detection System</h1>

          <textarea
            placeholder="Describe your emergency..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={handleEmergency}>
            🚨 Request Help
          </button>
        </>
      ) : (
        <>
          <h1 style={{ color: "green" }}>
            🚑 Help is on the way!
          </h1>

          <div style={{ height: "350px", marginTop: "20px" }}>
            <MapContainer
              center={location}
              zoom={15}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={location}>
                <Popup>
                  🚨 Emergency Location <br />
                  {message}
                </Popup>
              </Marker>
            </MapContainer>
          </div>

          <button
            onClick={handleReset}
            style={{ marginTop: "20px" }}
          >
            🔄 Make Another Request
          </button>
        </>
      )}
    </div>
  );
}

export default App;