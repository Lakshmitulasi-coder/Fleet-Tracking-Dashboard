import { useEffect, useRef, useState } from 'react'
import { useAppDispatch } from '../hooks'
import { processEventsBatch } from '../store/tripsSlice'
import { useSelector } from 'react-redux'
import type { RootState } from '../store/store'

export function useSimulation() {
  const dispatch = useAppDispatch()
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [simTime, setSimTime] = useState<Date | null>(null)
  const tickRef = useRef(250)
  const eventsByTrip = useSelector((s: RootState) => s.trips.eventsByTrip)

  useEffect(() => {
    const all = Object.values(eventsByTrip).flat()
    if (!all.length) return
    const min = Math.min(...all.map(e => new Date(e.timestamp).getTime()))
    setSimTime(new Date(min))
  }, [Object.keys(eventsByTrip).length])

  useEffect(() => {
    if (!isPlaying || !simTime) return
    let last = Date.now()
    const id = setInterval(() => {
      const now = Date.now()
      const realDelta = now - last
      last = now
      const simDelta = realDelta * speed
      const next = new Date(simTime.getTime() + simDelta)
      setSimTime(next)
      dispatch(processEventsBatch({ simTimeISO: next.toISOString() }))
    }, tickRef.current)
    return () => clearInterval(id)
  }, [isPlaying, simTime, speed, dispatch])

  return { isPlaying, setIsPlaying, speed, setSpeed, simTime, setSimTime }
}
