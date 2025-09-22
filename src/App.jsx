import React, { useState } from 'react'
import CustomMap from './components/CustomMap'
import InfoCard from './components/InfoCard'

export default function App() {
  const [selectedFeature, setSelectedFeature] = useState(null)

  return (
    <div className="app">
      <div className="header">
        <h1>Talkinglands — Map Assignment</h1>
        <div>Sumit Jadhao — Frontend Task</div>
      </div>

      <CustomMap setSelectedFeature={setSelectedFeature} />

      <div className="info-panel">
        <InfoCard feature={selectedFeature} />
        <div className="info-card">
          <h3>Instructions</h3>
          <ol>
            <li>Click markers or polygons to view details in the card.</li>
            <li>Marker click recenters the map (flyTo) and opens a popup.</li>
            <li>Polygons show density information and can be styled.</li>
          </ol>
        </div>
      </div>
    </div>
  )
}