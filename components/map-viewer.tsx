"use client"

import { motion } from "framer-motion"
import { MapPin } from "lucide-react"

interface MapViewerProps {
  latitude: number
  longitude: number
  address?: string
}

export default function MapViewer({ latitude, longitude, address }: MapViewerProps) {
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.541697818156!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMyowMCczOS4wIk4gNzTCsDA0JzQ4LjAiVw!5e0!3m2!1ses!2sco!4v1234567890`

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
      <div className="flex items-center gap-2">
        <MapPin size={20} className="text-primary" />
        <span className="font-semibold text-foreground">Tu Ubicación</span>
      </div>

      <div className="glass rounded-2xl overflow-hidden h-64">
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          referrerPolicy="no-referrer-when-downgrade"
          src={mapUrl}
          allowFullScreen
          loading="lazy"
          title="Mapa de ubicación"
        />
      </div>

      <div className="glass p-4 rounded-xl">
        <p className="text-xs text-muted-foreground mb-1">Coordenadas</p>
        <p className="text-sm font-semibold text-foreground">
          {latitude.toFixed(6)}, {longitude.toFixed(6)}
        </p>
        {address && (
          <>
            <p className="text-xs text-muted-foreground mt-2 mb-1">Dirección</p>
            <p className="text-sm text-foreground">{address}</p>
          </>
        )}
      </div>
    </motion.div>
  )
}
