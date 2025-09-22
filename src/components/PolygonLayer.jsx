import React from 'react'
import { Polygon, Popup } from 'react-leaflet'
import { polygonData } from '../api/spatialData'

export default function PolygonLayer({ setSelectedFeature }) {
  return (
    <>
      {polygonData.map((poly) => (
        <Polygon
          key={poly.id}
          positions={poly.coordinates}
          pathOptions={{ weight: 1, fillOpacity: 0.6, color: 'red' }}
          eventHandlers={{
            click: () => setSelectedFeature({ type: 'polygon', ...poly })
          }}
        >
          <Popup>
            <strong>{poly.name}</strong>
            <div>{poly.density}</div>
          </Popup>
        </Polygon>
      ))}
    </>
  )
}