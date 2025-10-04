import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet marker issue (default icons)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Fonction pour bouger la carte sur la position de l'utilisateur
function LocationMarker({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.setView(position, 13); // zoom 13 centré sur la position
    }
  }, [map, position]);

  return position ? (
    <Marker position={position}>
      <Popup>You are here 📍</Popup>
    </Marker>
  ) : null;
}

export default function Around() {
  const [position, setPosition] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
      },
      (err) => {
        console.error(err);
      }
    );
  }, []);

  return (
    <div className="z-10 text-center py-12">
      <h1 className="text-3xl font-bold mb-4">What's around you?</h1>
      <p className="text-gray-600 mb-6">Discover volleyball courts and events near you. Find the best spots to play around your location!</p>

      <div className="h-[500px] w-[90%] mx-auto rounded-xl overflow-hidden shadow-lg">
        <MapContainer center={[48.8566, 2.3522]} zoom={5} style={{ height: "100%", width: "100%" }} className="z-0">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
          />
          <LocationMarker position={position} />
        </MapContainer>
      </div>
    </div>
  );
}
