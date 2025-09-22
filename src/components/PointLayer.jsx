import React from 'react'
import { Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { pointData } from '../api/spatialData'

const iconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png'

const defaultIcon = new L.Icon({
  iconUrl,
  iconRetinaUrl: iconUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34]
})

export default function PointLayer({ setSelectedFeature }) {
  const map = useMap()

  return (
    <>
      {pointData.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={defaultIcon}
          eventHandlers={{
            click: () => {
              setSelectedFeature({ type: 'point', ...p })
              map.flyTo([p.lat, p.lng], 12)
            }
          }}
        >
          <Popup>
            <strong>{p.name}</strong>
            <div>{p.description}</div>
          </Popup>
        </Marker>
      ))}
    </>
  )
}