import React from 'react'

export default function PlaybackControls({ isPlaying, onToggle, speed, onSpeedChange, onReset, simTime }:
  { isPlaying: boolean; onToggle: ()=>void; speed: number; onSpeedChange: (s:number)=>void; onReset: ()=>void; simTime: Date | null }) {
  return (
    <div className="playback-controls">
      <button onClick={onToggle}>{isPlaying ? 'Pause' : 'Play'}</button>
      <label>Speed:</label>
      <select value={speed} onChange={(e) => onSpeedChange(Number(e.target.value))}>
        <option value={0.5}>0.5x</option>
        <option value={1}>1x</option>
        <option value={5}>5x</option>
        <option value={10}>10x</option>
      </select>
      <button onClick={onReset}>Reset</button>
      <div className="simtime">{simTime ? simTime.toISOString() : '—'}</div>
    </div>
  )
}
