import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'

const truckIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
})

export default function MapView({ vehicles }: { vehicles: { tripId: string; position?: {lat:number, lon:number}; status: string; progress: number }[] }) {
  const center: [number, number] = [37.8, -96]

  return (
    <MapContainer center={center} zoom={4} style={{ height: '100%', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {vehicles.map(v => v.position ? (
        <Marker key={v.tripId} position={[v.position.lat, v.position.lon]} icon={truckIcon}>
          <Popup>
            <div>
              <strong>{v.tripId}</strong>
              <div>Status: {v.status}</div>
              <div>Progress: {v.progress}%</div>
            </div>
          </Popup>
        </Marker>
      ) : null)}
    </MapContainer>
  )
}
