import React, { useEffect } from 'react'
import { useSimulation } from './hooks/useSimulation'
import { useAppDispatch } from './hooks'
import { loadEvents, resetSimulation } from './store/tripsSlice'
import { useSelector } from 'react-redux'
import type { RootState } from './store/store'
import MapView from './components/MapView'
import PlaybackControls from './components/PlaybackControls'
import FleetMetrics from './components/FleetMetrics'

export default function App() {
  const dispatch = useAppDispatch()
  const { isPlaying, setIsPlaying, speed, setSpeed, simTime } = useSimulation()
  const vehicles = useSelector((s: RootState) => s.trips.vehicles)

  useEffect(() => {
    fetch('/data/generated_trips.json').then(r => r.json()).then(data => dispatch(loadEvents(data))).catch(err=>console.error(err))
  }, [dispatch])

  return (
    <div className="app-root">
      <header className="topbar">
        <h1>MapUp — Fleet Tracking Dashboard</h1>
        <div className="controls">
          <PlaybackControls
            isPlaying={isPlaying}
            onToggle={() => setIsPlaying(!isPlaying)}
            speed={speed}
            onSpeedChange={s => setSpeed(s)}
            onReset={() => dispatch(resetSimulation())}
            simTime={simTime}
          />
        </div>
      </header>

      <main className="main-grid">
        <aside className="left-panel">
          <FleetMetrics vehicles={Object.values(vehicles)} />
        </aside>

        <section className="map-area">
          <MapView vehicles={Object.values(vehicles)} />
        </section>

        <aside className="right-panel">
          <h3>Trips</h3>
          <ul>
            {Object.values(vehicles).map(v => (
              <li key={v.tripId}>{v.tripId} — {v.status} — {v.progress}%</li>
            ))}
          </ul>
        </aside>
      </main>

      <footer className="footer">Built with care — extend for full assessment requirements.</footer>
    </div>
  )
}
