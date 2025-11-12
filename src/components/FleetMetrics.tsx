import React, { useMemo } from 'react'

export default function FleetMetrics({ vehicles }:{ vehicles: any[] }){
  const totals = useMemo(()=>{
    const total = vehicles.length
    const completed = vehicles.filter(v=>v.progress>=100).length
    const active = vehicles.filter(v=>v.progress>0 && v.progress<100).length
    const idle = total - active - completed
    return { total, completed, active, idle }
  }, [vehicles])

  return (
    <div>
      <h3>Fleet Summary</h3>
      <div>Total trips: {totals.total}</div>
      <div>Active: {totals.active}</div>
      <div>Completed: {totals.completed}</div>
      <div>Idle: {totals.idle}</div>
    </div>
  )
}
