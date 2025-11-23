import React, { useMemo, useState } from 'react'
import TransportForm from '../../components/TransportForm'
import TransportStats from '../../components/TransportStats'
import TransportMap from '../../components/TransportMap'
import api from '../../lib/api'

export default function Transport() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [timeline, setTimeline] = useState([])
  const onSubmit = async ({ source, destination }) => {
    setLoading(true)
    setResult(null)
    setTimeline([])
    try {
      const res = await api.post('/api/transport/route', { source, destination })
      const data = res.data
      setResult(data)
      const points = data.polyline || []
      const segs = []
      for (let i=1;i<points.length;i+=Math.max(1, Math.floor(points.length/8))) {
        const p = points[i]
        segs.push({ idx: i, lat: p[0], lng: p[1] })
      }
      setTimeline(segs)
    } catch (e) {
      setResult({ error: 'Failed to optimize route' })
    } finally {
      setLoading(false)
    }
  }
  const polyline = useMemo(()=> result?.polyline || [], [result])
  return (
    <div className="space-y-6">
      <TransportForm onSubmit={onSubmit} loading={loading} />
      {result && !result.error && (
        <>
          <TransportStats data={result} />
          <TransportMap polyline={polyline} />
          <div className="glass rounded-xl p-4 border border-white/20">
            <div className="text-white/70 text-sm mb-2">Route Timeline</div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {timeline.map(t=>(
                <div key={t.idx} className="rounded-lg bg-white/5 p-3">
                  <div className="text-xs text-white/60">Segment {t.idx}</div>
                  <div className="text-white/80">{t.lat.toFixed(3)}, {t.lng.toFixed(3)}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      {result?.error && (
        <div className="glass rounded-xl p-4 border border-white/20 text-red-300">{result.error}</div>
      )}
    </div>
  )
}