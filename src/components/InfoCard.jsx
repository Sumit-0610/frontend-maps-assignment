import React from 'react'

export default function InfoCard({ feature }) {
  if (!feature) {
    return (
      <div className="info-card">
        <h3>No selection</h3>
        <p>Click a marker or polygon on the map to view details here.</p>
      </div>
    )
  }

  return (
    <div className="info-card">
      <h3>{feature.name}</h3>
      <p>Type: {feature.type}</p>
      {feature.type === 'point' && (
        <>
          <p>Lat: {feature.lat}, Lng: {feature.lng}</p>
          <p>{feature.description}</p>
        </>
      )}
      {feature.type === 'polygon' && (
        <>
          <p>Density: {feature.density}</p>
          <p>Coordinates count: {feature.coordinates?.length ?? 0}</p>
        </>
      )}
    </div>
  )
}