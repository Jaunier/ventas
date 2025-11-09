"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Plus, X, Trash2, MapPin, Edit2, Navigation } from "lucide-react"
import { useState } from "react"
import { sellers } from "@/lib/data"

interface Sector {
  id: string
  name: string
  latitude: number
  longitude: number
  address: string
  deliveryDays: string[]
  assignedSeller: string
  createdAt: string
}

export default function SectorsManager({ onBack }: { onBack: () => void }) {
  const [sectors, setSectors] = useState<Sector[]>([
    {
      id: "SEC001",
      name: "Centro",
      latitude: 4.711,
      longitude: -74.0721,
      address: "Centro Comercial, Calle Principal",
      deliveryDays: ["Lunes", "Miércoles"],
      assignedSeller: "seller1",
      createdAt: "2024-01-01",
    },
    {
      id: "SEC002",
      name: "Sur",
      latitude: 4.6297,
      longitude: -74.0891,
      address: "Barrio Sur, Avenida Secundaria",
      deliveryDays: ["Martes", "Viernes"],
      assignedSeller: "seller2",
      createdAt: "2024-01-01",
    },
    {
      id: "SEC003",
      name: "Norte",
      latitude: 4.8297,
      longitude: -74.0891,
      address: "Zona Norte, Carrera Principal",
      deliveryDays: ["Miércoles"],
      assignedSeller: "seller1",
      createdAt: "2024-01-01",
    },
  ])

  const [showModal, setShowModal] = useState(false)
  const [editingSector, setEditingSector] = useState<Sector | null>(null)
  const [formData, setFormData] = useState<Omit<Sector, "id" | "createdAt">>({
    name: "",
    latitude: 0,
    longitude: 0,
    address: "",
    deliveryDays: [],
    assignedSeller: "",
  })

  const daysOfWeek = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]

  const handleAddSector = () => {
    setEditingSector(null)
    setFormData({
      name: "",
      latitude: 0,
      longitude: 0,
      address: "",
      deliveryDays: [],
      assignedSeller: "",
    })
    setShowModal(true)
  }

  const handleEditSector = (sector: Sector) => {
    setEditingSector(sector)
    setFormData({
      name: sector.name,
      latitude: sector.latitude,
      longitude: sector.longitude,
      address: sector.address,
      deliveryDays: sector.deliveryDays,
      assignedSeller: sector.assignedSeller,
    })
    setShowModal(true)
  }

  const handleSaveSector = () => {
    if (!formData.name || formData.latitude === 0 || formData.longitude === 0 || !formData.assignedSeller) {
      alert("Por favor completa todos los campos")
      return
    }

    if (editingSector) {
      setSectors(sectors.map((s) => (s.id === editingSector.id ? { ...editingSector, ...formData } : s)))
    } else {
      const newSector: Sector = {
        id: `SEC${Date.now()}`,
        ...formData,
        createdAt: new Date().toISOString().split("T")[0],
      }
      setSectors([...sectors, newSector])
    }
    setShowModal(false)
  }

  const handleDeleteSector = (id: string) => {
    setSectors(sectors.filter((s) => s.id !== id))
  }

  const toggleDeliveryDay = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      deliveryDays: prev.deliveryDays.includes(day)
        ? prev.deliveryDays.filter((d) => d !== day)
        : [...prev.deliveryDays, day],
    }))
  }

  const getSellerName = (sellerId: string) => {
    return sellers.find((s) => s.id === sellerId)?.name || "Sin asignar"
  }

  const handleGetGPS = async () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          })
        },
        (error) => {
          console.log("[v0] Error al obtener GPS:", error)
          alert("No se pudo obtener la ubicación. Verifica los permisos.")
        },
      )
    }
  }

  const handleTraceRoute = (lat: number, lng: number) => {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
    window.open(mapsUrl, "_blank")
  }

  return (
    <div className="min-h-screen pt-6 px-4 pb-24">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <MapPin size={28} />
            Gestión de Sectores
          </h1>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="glass p-3 rounded-full"
          >
            <X size={20} />
          </motion.button>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleAddSector}
        className="w-full mb-6 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
      >
        <Plus size={20} />
        Agregar Nuevo Sector
      </motion.button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        {sectors.map((sector, index) => (
          <motion.div
            key={sector.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="glass p-4 rounded-2xl"
          >
            <div className="flex gap-3">
              <div className="p-2 bg-primary/20 rounded-lg flex-shrink-0">
                <MapPin size={20} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-lg">{sector.name}</h3>
                <p className="text-sm text-muted-foreground">{sector.address}</p>
                <p className="text-sm font-semibold text-primary mt-1">
                  Vendedor: {getSellerName(sector.assignedSeller)}
                </p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {sector.deliveryDays.map((day) => (
                    <span
                      key={day}
                      className="text-xs bg-secondary/30 text-secondary-foreground px-2 py-1 rounded-full"
                    >
                      {day}
                    </span>
                  ))}
                </div>

                <div className="mt-3 w-full h-24 rounded-lg overflow-hidden bg-white/30">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyDummyKey&q=${sector.latitude},${sector.longitude}`}
                  />
                </div>

                <p className="text-xs text-muted-foreground mt-2">
                  GPS: {sector.latitude.toFixed(4)}, {sector.longitude.toFixed(4)}
                </p>
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-white/20 mt-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleTraceRoute(sector.latitude, sector.longitude)}
                className="flex-1 flex items-center justify-center gap-1 p-2 bg-blue-100/30 hover:bg-blue-200/50 rounded-lg transition-colors"
              >
                <Navigation size={16} className="text-blue-500" />
                <span className="text-xs text-blue-500">Trazar Ruta</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleEditSector(sector)}
                className="flex-1 flex items-center justify-center gap-1 p-2 bg-white/30 hover:bg-white/50 rounded-lg transition-colors"
              >
                <Edit2 size={16} />
                <span className="text-xs">Editar</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDeleteSector(sector.id)}
                className="flex-1 flex items-center justify-center gap-1 p-2 bg-red-100/30 hover:bg-red-200/50 rounded-lg transition-colors"
              >
                <Trash2 size={16} className="text-red-500" />
                <span className="text-xs text-red-500">Eliminar</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* MODAL CON GPS AUTOMÁTICO */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-end z-50"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md glass rounded-t-3xl p-6 overflow-y-auto max-h-[85vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">
                  {editingSector ? "Editar Sector" : "Agregar Nuevo Sector"}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-white/30 rounded-lg transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Nombre del Sector</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ej: Centro, Sur, Norte"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Dirección</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="ej: Centro Comercial, Calle Principal"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleGetGPS}
                  className="w-full bg-blue-500/20 text-blue-600 py-2 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-500/30 transition-all"
                >
                  <Navigation size={18} />
                  Obtener Ubicación Actual
                </motion.button>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Latitud</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={formData.latitude}
                    onChange={(e) => setFormData({ ...formData, latitude: Number.parseFloat(e.target.value) })}
                    placeholder="4.7110"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Longitud</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={formData.longitude}
                    onChange={(e) => setFormData({ ...formData, longitude: Number.parseFloat(e.target.value) })}
                    placeholder="-74.0721"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Vendedor Asignado</label>
                  <select
                    value={formData.assignedSeller}
                    onChange={(e) => setFormData({ ...formData, assignedSeller: e.target.value })}
                    className="w-full glass px-4 py-2 rounded-lg text-foreground outline-none"
                  >
                    <option value="">Selecciona un vendedor</option>
                    {sellers.map((seller) => (
                      <option key={seller.id} value={seller.id}>
                        {seller.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Días de Entrega</label>
                  <div className="grid grid-cols-2 gap-2">
                    {daysOfWeek.map((day) => (
                      <motion.button
                        key={day}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleDeliveryDay(day)}
                        className={`py-2 px-3 rounded-lg font-semibold transition-all text-sm ${
                          formData.deliveryDays.includes(day)
                            ? "bg-primary text-primary-foreground"
                            : "glass text-foreground hover:bg-white/50"
                        }`}
                      >
                        {day}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveSector}
                  className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-2xl font-semibold hover:shadow-lg transition-all mt-6"
                >
                  {editingSector ? "Actualizar Sector" : "Crear Sector"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
