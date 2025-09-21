import React, { useEffect, useState } from "react";

export default function Location() {
  const [city, setCity] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();
        console.log("IP location data:", data);
        setCity(data.city || data.region || "Unknown City");
      } catch (err) {
        console.error("IP location error:", err);
        setError("Unable to detect location via IP.");
      }
    };
    fetchLocation();
  }, []);

  return (
    <div className="fixed text-white" style={{ zIndex: 1000 }}>
      {city && <div>📍 {city}</div>}
      {error && <div>⚠️ {error}</div>}
      {!city && !error && <div>Detecting location…</div>}
    </div>
  );
}
