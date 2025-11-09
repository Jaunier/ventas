"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, MapPin, Phone, Mail, User, Navigation, ChevronDown } from "lucide-react"
import { useState } from "react"
import MapViewer from "@/components/map-viewer"
import OrderHistory from "@/components/order-history"
import PaymentOptions from "@/components/payment-options"
import DistributionRoutes from "@/components/distribution-routes"
import DeliveryCalendar from "@/components/delivery-calendar"
import { sampleOrders, distributionRoutes, promotions, sellers } from "@/lib/data"

interface ProfileScreenProps {
  onBack: () => void
}

export default function ProfileScreen({ onBack }: ProfileScreenProps) {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    gpsLocation: { lat: 0, lng: 0 },
    sector: "Centro",
    vendor: "seller1",
  })

  const [savedLocation, setSavedLocation] = useState(false)
  const [activeTab, setActiveTab] = useState<"info" | "orders" | "payment" | "routes" | "promotions" | "calendar">(
    "info",
  )
  const [selectedPaymentAmount, setSelectedPaymentAmount] = useState(0)
  const [showSectorDropdown, setShowSectorDropdown] = useState(false)
  const [showVendorDropdown, setShowVendorDropdown] = useState(false)

  const sectors = ["Centro", "Sur", "Norte", "Este", "Oeste"]

  const handleChange = (field: string, value: string) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  const handleGetLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords
        setProfile((prev) => ({
          ...prev,
          gpsLocation: { lat: latitude, lng: longitude },
        }))
        setSavedLocation(true)
      })
    }
  }

  const handleSaveProfile = () => {
    localStorage.setItem("userProfile", JSON.stringify(profile))
    setSavedLocation(true)
  }

  const tabs = [
    { id: "info" as const, label: "Información" },
    { id: "orders" as const, label: "Pedidos" },
    { id: "payment" as const, label: "Pagos" },
    { id: "routes" as const, label: "Rutas" },
    { id: "promotions" as const, label: "Promociones" },
    { id: "calendar" as const, label: "Entregas" },
  ]

  const sortedOrders = [...sampleOrders].sort((a, b) => {
    if (a.status === "pending" && b.status !== "pending") return -1
    if (a.status !== "pending" && b.status === "pending") return 1
    return 0
  })

  return (
    <div className="min-h-screen pt-6 px-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-8"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="glass p-3 rounded-full"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <h1 className="text-2xl font-bold text-foreground">Mi Perfil</h1>
      </motion.div>

      {/* Profile Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex justify-center mb-8"
      >
        <div className="glass p-6 rounded-full">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary/50 flex items-center justify-center">
            <User size={40} className="text-primary-foreground" />
          </div>
        </div>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-2 mb-6 overflow-x-auto pb-2"
      >
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-2 rounded-xl font-semibold whitespace-nowrap transition-all text-sm ${
              activeTab === tab.id
                ? "glass bg-white/50 text-primary"
                : "glass text-muted-foreground hover:text-foreground"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Content Sections */}
      <AnimatePresence mode="wait">
        {activeTab === "info" && (
          <motion.div
            key="info"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4 mb-8"
          >
            {/* Name Field */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <label className="block text-sm font-semibold text-foreground mb-2">Nombre Completo</label>
              <div className="glass px-4 py-3 rounded-xl flex items-center gap-3">
                <User size={18} className="text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Ingresa tu nombre"
                  value={profile.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
                />
              </div>
            </motion.div>

            {/* Email Field */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <label className="block text-sm font-semibold text-foreground mb-2">Correo Electrónico</label>
              <div className="glass px-4 py-3 rounded-xl flex items-center gap-3">
                <Mail size={18} className="text-muted-foreground" />
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  value={profile.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
                />
              </div>
            </motion.div>

            {/* Phone Field */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <label className="block text-sm font-semibold text-foreground mb-2">Número de Teléfono</label>
              <div className="glass px-4 py-3 rounded-xl flex items-center gap-3">
                <Phone size={18} className="text-muted-foreground" />
                <input
                  type="tel"
                  placeholder="(555) 000-0000"
                  value={profile.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
                />
              </div>
            </motion.div>

            {/* Address Field */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <label className="block text-sm font-semibold text-foreground mb-2">Dirección de Entrega</label>
              <div className="glass px-4 py-3 rounded-xl flex items-start gap-3">
                <MapPin size={18} className="text-muted-foreground mt-1 flex-shrink-0" />
                <textarea
                  placeholder="Ingresa tu dirección de entrega"
                  value={profile.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground resize-none"
                  rows={3}
                />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <label className="block text-sm font-semibold text-foreground mb-2">Tu Sector</label>
              <div className="relative">
                <motion.button
                  onClick={() => setShowSectorDropdown(!showSectorDropdown)}
                  className="w-full glass px-4 py-3 rounded-xl flex items-center justify-between text-foreground"
                >
                  <span>{profile.sector}</span>
                  <ChevronDown size={18} className={`transition-transform ${showSectorDropdown ? "rotate-180" : ""}`} />
                </motion.button>
                <AnimatePresence>
                  {showSectorDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full mt-2 w-full glass rounded-xl overflow-hidden z-10 border border-white/20"
                    >
                      {sectors.map((sector) => (
                        <motion.button
                          key={sector}
                          onClick={() => {
                            handleChange("sector", sector)
                            setShowSectorDropdown(false)
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-white/20 transition-colors border-b border-white/10 last:border-0"
                        >
                          {sector}
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <label className="block text-sm font-semibold text-foreground mb-2">Vendedor Asignado</label>
              <div className="relative">
                <motion.button
                  onClick={() => setShowVendorDropdown(!showVendorDropdown)}
                  className="w-full glass px-4 py-3 rounded-xl flex items-center justify-between text-foreground"
                >
                  <span>{sellers.find((s) => s.id === profile.vendor)?.name || "Seleccionar vendedor"}</span>
                  <ChevronDown size={18} className={`transition-transform ${showVendorDropdown ? "rotate-180" : ""}`} />
                </motion.button>
                <AnimatePresence>
                  {showVendorDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-full mt-2 w-full glass rounded-xl overflow-hidden z-10 border border-white/20 max-h-48 overflow-y-auto"
                    >
                      {sellers.map((seller) => (
                        <motion.button
                          key={seller.id}
                          onClick={() => {
                            handleChange("vendor", seller.id)
                            setShowVendorDropdown(false)
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-white/20 transition-colors border-b border-white/10 last:border-0"
                        >
                          <p className="font-semibold">{seller.name}</p>
                          <p className="text-xs text-muted-foreground">{seller.email}</p>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* GPS Location Field */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
              <label className="block text-sm font-semibold text-foreground mb-2">Ubicación GPS</label>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGetLocation}
                className="w-full glass px-4 py-3 rounded-xl flex items-center gap-2 hover:bg-white/20 transition-colors"
              >
                <Navigation size={18} className="text-primary flex-shrink-0" />
                <span className="text-foreground font-semibold flex-1 text-left">
                  {savedLocation && profile.gpsLocation.lat ? "Ubicación guardada" : "Obtener mi ubicación"}
                </span>
              </motion.button>

              {savedLocation && profile.gpsLocation.lat > 0 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                  <MapViewer
                    latitude={profile.gpsLocation.lat}
                    longitude={profile.gpsLocation.lng}
                    address={profile.address}
                  />
                </motion.div>
              )}
            </motion.div>

            {/* Save Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSaveProfile}
              className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-4 rounded-2xl font-semibold hover:shadow-lg transition-all"
            >
              Guardar Perfil
            </motion.button>
          </motion.div>
        )}

        {activeTab === "orders" && (
          <motion.div
            key="orders"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8"
          >
            <OrderHistory orders={sortedOrders} />
          </motion.div>
        )}

        {activeTab === "payment" && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8"
          >
            <div className="space-y-4">
              <div className="glass p-4 rounded-2xl">
                <p className="text-sm text-muted-foreground mb-2">Saldo Pendiente</p>
                <h3 className="text-3xl font-bold text-primary">
                  ${sampleOrders.reduce((sum, o) => sum + o.pendingAmount, 0).toFixed(2)}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">De ordenes activas</p>
              </div>
              <PaymentOptions
                amount={sampleOrders.reduce((sum, o) => sum + o.pendingAmount, 0)}
                onPaymentSelect={(method) => {
                  console.log("[v0] Payment method selected:", method)
                }}
              />
            </div>
          </motion.div>
        )}

        {activeTab === "routes" && (
          <motion.div
            key="routes"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8"
          >
            <DistributionRoutes routes={distributionRoutes} userSector={profile.sector} />
          </motion.div>
        )}

        {activeTab === "promotions" && (
          <motion.div
            key="promotions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Promociones Activas</h3>
              {promotions
                .filter((p) => p.active)
                .map((promo, index) => (
                  <motion.div
                    key={promo.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass p-4 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">{promo.name}</h4>
                        <p className="text-sm text-muted-foreground">{promo.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary">{promo.discount}%</div>
                        <p className="text-xs text-muted-foreground">Descuento</p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-white/20">
                      <p className="text-xs text-muted-foreground">Válido hasta: {promo.expirationDate}</p>
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        )}

        {activeTab === "calendar" && (
          <motion.div
            key="calendar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8"
          >
            <DeliveryCalendar userSector={profile.sector} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info Footer */}
      {activeTab === "info" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass p-4 rounded-2xl text-center text-sm text-muted-foreground mb-8"
        >
          <p>Tu información está protegida y encriptada para tu seguridad.</p>
        </motion.div>
      )}
    </div>
  )
}
