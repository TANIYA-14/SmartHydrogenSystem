import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

export default function TransportMap({ polyline=[] }) {
  const ref = useRef(null)
  const mapRef = useRef(null)
  useEffect(()=>{
    if (!mapRef.current && ref.current) {
      mapRef.current = L.map(ref.current)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: ''
      }).addTo(mapRef.current)
    }
    if (mapRef.current && polyline && polyline.length) {
      const latlngs = polyline.map(p=>L.latLng(p[0], p[1]))
      const group = L.featureGroup()
      const line = L.polyline(latlngs, { color: '#30FF9B', weight: 5, opacity: 0.9 })
      line.addTo(group)
      const start = latlngs[0]
      const end = latlngs[latlngs.length-1]
      L.marker(start).addTo(group)
      L.marker(end).addTo(group)
      group.addTo(mapRef.current)
      mapRef.current.fitBounds(group.getBounds(), { padding: [20,20] })
      return () => {
        group.remove()
      }
    }
  }, [polyline])
  return (
    <div className="glass rounded-xl p-2 border border-white/20">
      <div ref={ref} style={{height:'420px'}}></div>
    </div>
  )
}