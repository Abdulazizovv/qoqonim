'use client';

import { useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface POI {
  slug: string;
  name: string;
  lat: number;
  lng: number;
}

interface Props {
  pois: POI[];
  activeSlug: string | null;
  onSelect: (slug: string) => void;
}

const pinIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      width: 36px; height: 36px;
      border-radius: 50%;
      background: linear-gradient(135deg, #FFD700, #E6C200);
      border: 3px solid #000666;
      box-shadow: 0 8px 24px rgba(0,6,102,0.4);
      display: grid; place-items: center;
      color: #000666; font-weight: 700;
      font-family: 'Inter', sans-serif;
      transform: translate(-50%, -100%);
    ">•</div>
  `,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
});

function FlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 15, { duration: 0.8 });
  }, [lat, lng, map]);
  return null;
}

export function LeafletMap({ pois, activeSlug, onSelect }: Props) {
  const active = pois.find((p) => p.slug === activeSlug);
  const center: [number, number] = active
    ? [active.lat, active.lng]
    : [40.5283, 70.9425];

  return (
    <MapContainer
      center={center}
      zoom={14}
      scrollWheelZoom
      className="absolute inset-0 z-0"
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {active && <FlyTo lat={active.lat} lng={active.lng} />}
      {pois.map((p) => (
        <Marker
          key={p.slug}
          position={[p.lat, p.lng]}
          icon={pinIcon}
          eventHandlers={{ click: () => onSelect(p.slug) }}
        />
      ))}
    </MapContainer>
  );
}
