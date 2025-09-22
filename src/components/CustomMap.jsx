import React from 'react'
import { MapContainer, TileLayer } from 'react-leaflet'
import PointLayer from './PointLayer'
import PolygonLayer from './PolygonLayer'
import 'leaflet/dist/leaflet.css'

export default function CustomMap({ setSelectedFeature }) {
  const center = [38.9072, -77.0369]

  return (
    <div className="map-wrap">
      <MapContainer center={center} zoom={6} scrollWheelZoom={true} style={{ height: '480px', width: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <PointLayer setSelectedFeature={setSelectedFeature} />
        <PolygonLayer setSelectedFeature={setSelectedFeature} />
      </MapContainer>
    </div>
  )
}