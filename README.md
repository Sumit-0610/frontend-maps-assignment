# Talkinglands Frontend Assignment

A React + Vite project implementing an interactive map with **Point** and **Polygon layers**, meeting the requirements from the Talkinglands frontend developer assignment.

---

## 🚀 Features Implemented

* **Map Container (Leaflet + React-Leaflet)**

  * Centered on Washington, D.C.
  * Pan and zoom enabled.

* **Point Layer**

  * Displays markers (points of interest).
  * Popups show name & description.
  * On click → marker recenters the map and updates details in UI card.

* **Polygon Layer**

  * Overlays polygons (demo regions with population density info).
  * Styled with red outlines and semi-transparent fill.
  * On click → popup + info in UI card.

* **Info Card**

  * Displays details of the last selected feature (point or polygon).
  * Shows lat/lng + description for points.
  * Shows density + coordinates count for polygons.
  * Default message when nothing is selected.

* **Mock Spatial Data** (`src/api/spatialData.js`)

  * Simulates API responses for points and polygons.
  * Easily swappable with real API via Axios.

* **Componentized Code Structure**

  * `CustomMap` → base map container
  * `PointLayer` → markers
  * `PolygonLayer` → polygons
  * `InfoCard` → feature details display

---

## 📂 Project Structure

```
frontend-maps-assignment/
├── public/
│   └── index.html         # entry HTML
├── src/
│   ├── api/
│   │   └── spatialData.js # mock data (points + polygons)
│   ├── components/
│   │   ├── CustomMap.jsx
│   │   ├── PointLayer.jsx
│   │   ├── PolygonLayer.jsx
│   │   └── InfoCard.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Requirements

* Node.js v20 (recommended, tested)
* npm, yarn, or pnpm package manager

---

## ▶️ Setup & Run

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd frontend-maps-assignment
```

### 2. Install dependencies

```bash
npm install   # or yarn install
```

### 3. Start dev server

```bash
npm run dev   # or yarn dev
```

Vite will start a server at:

```
http://localhost:5173/
```

Open in browser and interact with the map.

---

## 📸 Screenshots (to add after running)

1. **Initial Map View** with markers and polygons.
2. **Marker Clicked** showing popup and InfoCard details.
3. **Polygon Clicked** showing popup and InfoCard details.

*(Take screenshots locally after running and paste them here before submission)*

---

## 📝 Notes

* Mock data is provided in `spatialData.js`.
* Replace with a real API (via Axios) if needed.
* Built with React 18, Vite 5, Leaflet 1.9, React-Leaflet 4.
* Uses OpenStreetMap tiles (free).

---

## 👨‍💻 Author

**Sumit Jadhao**
Frontend Developer Assignment for **Talkinglands**
