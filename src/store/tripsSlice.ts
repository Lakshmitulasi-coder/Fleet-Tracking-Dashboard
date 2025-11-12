import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { EventItem } from '../types'

type VehicleState = {
  tripId: string
  processedIndex: number
  position?: { lat: number; lon: number }
  status: string
  progress: number
  alerts: string[]
}

type TripsState = {
  vehicles: Record<string, VehicleState>
  eventsByTrip: Record<string, EventItem[]>
}

const initialState: TripsState = { vehicles: {}, eventsByTrip: {} }

const tripsSlice = createSlice({
  name: 'trips',
  initialState,
  reducers: {
    loadEvents(state, action: PayloadAction<EventItem[]>) {
      const byTrip: Record<string, EventItem[]> = {}
      action.payload.forEach(ev => {
        byTrip[ev.tripId] = byTrip[ev.tripId] || []
        byTrip[ev.tripId].push(ev)
      })
      Object.keys(byTrip).forEach(k => {
        byTrip[k].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
        state.eventsByTrip[k] = byTrip[k]
        state.vehicles[k] = { tripId: k, processedIndex: 0, status: 'idle', progress: 0, alerts: [] }
      })
    },
    processEventsBatch(state, action: PayloadAction<{ simTimeISO: string }>) {
      const simTime = new Date(action.payload.simTimeISO).getTime()
      Object.entries(state.eventsByTrip).forEach(([tripId, events]) => {
        const v = state.vehicles[tripId]
        if (!v) return
        while (v.processedIndex < events.length && new Date(events[v.processedIndex].timestamp).getTime() <= simTime) {
          const ev = events[v.processedIndex]
          if (ev.lat !== undefined && ev.lon !== undefined) v.position = { lat: ev.lat, lon: ev.lon }
          v.status = ev.eventType
          if (ev.meta?.progressPercent !== undefined) v.progress = ev.meta.progressPercent
          if (ev.eventType === 'ALERT') v.alerts.push(ev.meta?.message || 'alert')
          v.processedIndex += 1
        }
      })
    },
    resetSimulation(state) {
      Object.values(state.vehicles).forEach(v => {
        v.processedIndex = 0
        v.position = undefined
        v.status = 'idle'
        v.progress = 0
        v.alerts = []
      })
    }
  }
})

export const { loadEvents, processEventsBatch, resetSimulation } = tripsSlice.actions
export default tripsSlice.reducer
