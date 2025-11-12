const fs = require('fs')
const path = require('path')

function generateTrip(tripId, startLat, startLon, endLat, endLon, startTs, eventsCount) {
  const out = []
  const start = new Date(startTs).getTime()
  const end = start + eventsCount * 15 * 60 * 1000 // spread by 15 minutes
  for (let i = 0; i < eventsCount; i++) {
    const t = new Date(Math.floor(start + ((end - start) * (i / (eventsCount - 1))))).toISOString()
    const lat = startLat + (endLat - startLat) * (i / (eventsCount - 1)) + (Math.random()-0.5)*0.01
    const lon = startLon + (endLon - startLon) * (i / (eventsCount - 1)) + (Math.random()-0.5)*0.01
    out.push({ tripId, timestamp: t, eventType: 'POSITION', lat: parseFloat(lat.toFixed(6)), lon: parseFloat(lon.toFixed(6)), meta: { progressPercent: Math.round(100 * i / (eventsCount - 1)), speed: 40 + Math.round(Math.random()*30) } })
  }
  return out
}

const trips = [
  generateTrip('cross_country',40.7128,-74.0060,34.0522,-118.2437,'2025-11-01T00:00:00Z',4000),
  generateTrip('urban_dense',37.7749,-122.4194,37.7840,-122.4075,'2025-11-02T08:00:00Z',2500),
  generateTrip('mountain_cancelled',39.7392,-104.9903,40.0150,-105.2705,'2025-11-03T05:00:00Z',1500),
  generateTrip('southern_tech',29.7604,-95.3698,32.7767,-96.7970,'2025-11-02T07:00:00Z',2000),
  generateTrip('regional_logistics',34.7465,-92.2896,36.1627,-86.7816,'2025-11-01T06:00:00Z',1200)
]

const combined = trips.flat()
fs.mkdirSync(path.join(__dirname, '..', 'public', 'data'), { recursive: true })
fs.writeFileSync(path.join(__dirname, '..', 'public', 'data', 'generated_trips.json'), JSON.stringify(combined, null, 2))
console.log('Generated', combined.length, 'events to public/data/generated_trips.json')
