import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

function KartenKlick({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });

  return null;
}

export default function Revierkarte() {
  const [punkte, setPunkte] = useState([]);

  function punktHinzufuegen(position) {
    const neuerPunkt = {
      id: Date.now(),
      lat: position.lat,
      lng: position.lng,
    };

    setPunkte((alt) => [...alt, neuerPunkt]);
  }

  return (
    <div style={{ width: "100%", height: "65vh", borderRadius: "14px", overflow: "hidden" }}>
      <MapContainer
        center={[51.45, 11.97]}
        zoom={12}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <KartenKlick onMapClick={punktHinzufuegen} />

        {punkte.map((punkt) => (
          <Marker key={punkt.id} position={[punkt.lat, punkt.lng]} />
        ))}
      </MapContainer>
    </div>
  );
}