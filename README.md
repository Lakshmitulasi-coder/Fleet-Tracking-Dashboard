# MapUp Fleet Tracking Dashboard (Full-scale ZIP)

This repository is a full-scale starter project for the MapUp Fleet Tracking Dashboard assessment.
It includes a script to generate a large dataset (12k+ events) and a React + TypeScript + Leaflet app that replays events in real-time.

## Quick start

1. Unzip the project.
2. `npm install`
3. `npm run dev`
4. In another shell, to regenerate a fresh dataset: `npm run generate-data` (writes to `public/data/generated_trips.json`)
5. Open http://localhost:5173

## Notes
- The pre-generated dataset is located at `public/data/generated_trips.json` (about 11200 events).
- For performance with very large datasets consider adding a Web Worker and batch UI updates.
"# Fleet-Tracking-Dashboard" 
