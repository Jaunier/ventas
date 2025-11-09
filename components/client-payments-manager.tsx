"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  ChevronDown,
  Plus,
  X,
  Banknote,
  Smartphone,
  CreditCard,
  Filter,
  MapPin,
  Navigation,
  Upload,
  AlertCircle,
} from "lucide-react"
import { useState } from "react"
import { clientPayments } from "@/lib/data"

interface ClientPaymentsManagerProps {
  onBack: () => void
}

export default function ClientPaymentsManager({ onBack }: ClientPaymentsManagerProps) {
  const [payments, setPayments] = useState(clientPayments)
  const [selectedClient, setSelectedClient] = useState<(typeof clientPayments)[0] | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [paymentAmount, setPaymentAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<"nequi" | "daviplata" | "banco" | "cash">("cash")
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "paid">("all")
  const [sectorFilter, setSectorFilter] = useState<"all" | string>("all")
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null)

  const sectors = ["Centro", "Sur", "Norte", "Este", "Oeste"]

  const filteredPayments = payments
    .filter((p) => {
      const matchesSector = sectorFilter === "all" || p.sector === sectorFilter
      const matchesSearch =
        p.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.clientId.toLowerCase().includes(searchTerm.toLowerCase())

      if (statusFilter === "pending") return matchesSector && matchesSearch && p.pendingAmount > 0
      if (statusFilter === "paid") return matchesSector && matchesSearch && p.pendingAmount === 0
      return matchesSector && matchesSearch
    })
    .sort((a, b) => b.pendingAmount - a.pendingAmount)

  const handleAddPayment = () => {
    if (!selectedClient || !paymentAmount || isNaN(Number(paymentAmount))) {
      alert("Por favor ingresa un monto válido")
      return
    }

    const amount = Number(paymentAmount)
    if (amount <= 0) {
      alert("El monto debe ser mayor a 0")
      return
    }

    if (["nequi", "daviplata", "banco"].includes(paymentMethod) && !uploadedPhoto) {
      alert("Por favor carga la foto del comprobante")
      return
    }

    setPayments(
      payments.map((p) => {
        if (p.id === selectedClient.id) {
          const newPaidAmount = p.paidAmount + amount
          const newPendingAmount = Math.max(0, p.totalDebt - newPaidAmount)

          return {
            ...p,
            paidAmount: newPaidAmount,
            pendingAmount: newPendingAmount,
            lastPaymentDate: new Date().toISOString().split("T")[0],
            paymentHistory: [
              ...p.paymentHistory,
              {
                date: new Date().toISOString().split("T")[0],
                amount,
                method: paymentMethod,
              },
            ],
          }
        }
        return p
      }),
    )

    setSelectedClient(null)
    setPaymentAmount("")
    setUploadedPhoto(null)
    setShowPaymentModal(false)
    alert("Pago registrado exitosamente")
  }

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedPhoto(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleTraceRoute = (client: (typeof clientPayments)[0]) => {
    const mapsUrl = `https://www.google.com/maps/?q=${client.latitude},${client.longitude}`
    window.open(mapsUrl, "_blank")
  }

  const paymentMethodIcons = {
    cash: <Banknote size={20} className="text-green-500" />,
    nequi: <Smartphone size={20} className="text-orange-500" />,
    daviplata: <Smartphone size={20} className="text-purple-500" />,
    banco: <CreditCard size={20} className="text-blue-500" />,
  }

  const paymentMethodLabels = {
    cash: "Efectivo",
    nequi: "Nequi",
    daviplata: "Daviplata",
    banco: "Transferencia Bancaria",
  }

  const pendingCount = filteredPayments.filter((p) => p.pendingAmount > 0).length
  const paidCount = filteredPayments.filter((p) => p.pendingAmount === 0).length

  return (
    <div className="min-h-screen pt-6 px-4 pb-24">
      {/* Encabezado */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Gestión de Pagos</h1>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="glass p-3 rounded-full"
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* Búsqueda */}
        <div className="glass px-4 py-3 rounded-xl flex items-center gap-2 border border-white/20">
          <Search size={20} className="text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar cliente por nombre o ID..."
            className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
          />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <p className="text-xs font-semibold text-muted-foreground mb-2">FILTRAR POR SECTOR:</p>
        <select
          value={sectorFilter}
          onChange={(e) => setSectorFilter(e.target.value)}
          className="w-full glass px-4 py-3 rounded-lg text-foreground bg-transparent border border-white/20 outline-none font-semibold"
        >
          <option value="all" className="bg-background">
            Todos los Sectores
          </option>
          {sectors.map((s) => (
            <option key={s} value={s} className="bg-background">
              {s}
            </option>
          ))}
        </select>
      </motion.div>

      {/* Filtros de estado */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 mb-6">
        {[
          { id: "all", label: "Todos", count: filteredPayments.length },
          { id: "pending", label: "Pendientes", count: pendingCount },
          { id: "paid", label: "Pagados", count: paidCount },
        ].map((filter) => (
          <motion.button
            key={filter.id}
            onClick={() => setStatusFilter(filter.id as any)}
            className={`glass px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 transition-all ${
              statusFilter === filter.id
                ? "bg-primary/30 text-primary border border-primary/50"
                : "text-muted-foreground hover:text-foreground border border-white/20"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Filter size={16} />
            {filter.label} ({filter.count})
          </motion.button>
        ))}
      </motion.div>

      {/* Lista de clientes con saldo */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        {filteredPayments.length === 0 ? (
          <div className="glass p-8 rounded-2xl text-center">
            <p className="text-muted-foreground">No se encontraron clientes</p>
          </div>
        ) : (
          filteredPayments.map((payment, index) => (
            <motion.div
              key={payment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => setSelectedClient(payment)}
                className={`w-full glass p-4 rounded-2xl text-left transition-all ${
                  selectedClient?.id === payment.id ? "bg-primary/20 border-2 border-primary" : "border border-white/20"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{payment.clientName}</h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      ID: {payment.clientId} | Sector: {payment.sector}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <MapPin size={14} />
                      <span>{payment.address}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      GPS: {payment.latitude.toFixed(4)}, {payment.longitude.toFixed(4)}
                    </p>
                    <div className="flex gap-4 mt-2 text-sm">
                      <span>
                        Total: <span className="font-semibold text-foreground">${payment.totalDebt.toFixed(2)}</span>
                      </span>
                      <span>
                        Pagado: <span className="font-semibold text-green-500">${payment.paidAmount.toFixed(2)}</span>
                      </span>
                      <span>
                        Pendiente:{" "}
                        <span
                          className={`font-semibold ${payment.pendingAmount > 0 ? "text-red-500" : "text-green-500"}`}
                        >
                          ${payment.pendingAmount.toFixed(2)}
                        </span>
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`transition-transform ${selectedClient?.id === payment.id ? "rotate-180" : ""}`}
                  />
                </div>

                {/* Detalles expandidos */}
                <AnimatePresence>
                  {selectedClient?.id === payment.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 pt-4 border-t border-white/20 space-y-3"
                    >
                      <p className="text-xs font-semibold text-foreground mb-3">Historial de Pagos:</p>
                      <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                        {payment.paymentHistory.map((hist, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between text-xs bg-white/10 p-2 rounded-lg"
                          >
                            <div className="flex items-center gap-2 flex-1">
                              {paymentMethodIcons[hist.method as keyof typeof paymentMethodIcons]}
                              <div>
                                <p className="text-foreground font-semibold">{hist.date}</p>
                                <p className="text-muted-foreground">
                                  {paymentMethodLabels[hist.method as keyof typeof paymentMethodLabels]}
                                </p>
                              </div>
                            </div>
                            <p className="text-foreground font-bold">${hist.amount.toFixed(2)}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        {payment.pendingAmount > 0 && (
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setShowPaymentModal(true)}
                            className="flex-1 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
                          >
                            <Plus size={16} />
                            Registrar Pago
                          </motion.button>
                        )}
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleTraceRoute(payment)}
                          className="flex-1 glass py-2 rounded-lg font-semibold flex items-center justify-center gap-2 border border-primary/30"
                        >
                          <Navigation size={16} />
                          Trazar Ruta
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))
        )}
      </motion.div>

      {/* Modal de pago */}
      <AnimatePresence>
        {showPaymentModal && selectedClient && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-end z-50"
            onClick={() => setShowPaymentModal(false)}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md glass rounded-t-3xl p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">Registrar Pago</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowPaymentModal(false)}
                  className="p-2 hover:bg-white/30 rounded-lg"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Cliente:</p>
                <p className="font-bold text-foreground">{selectedClient.clientName}</p>
                <p className="text-sm text-red-500 font-semibold mt-2">
                  Saldo pendiente: ${selectedClient.pendingAmount.toFixed(2)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Monto a Pagar</label>
                <input
                  type="number"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  max={selectedClient.pendingAmount}
                  className="w-full glass px-4 py-3 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Forma de Pago</label>
                <div className="space-y-2">
                  {(["cash", "nequi", "daviplata", "banco"] as const).map((method) => (
                    <motion.label
                      key={method}
                      whileHover={{ scale: 1.02 }}
                      className="glass p-3 rounded-lg flex items-center gap-2 cursor-pointer border-2"
                      style={{
                        borderColor: paymentMethod === method ? "hsl(var(--primary))" : "transparent",
                      }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={(e) => setPaymentMethod(e.target.value as any)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="font-semibold text-foreground flex-1">{paymentMethodLabels[method]}</span>
                      {paymentMethodIcons[method]}
                    </motion.label>
                  ))}
                </div>
              </div>

              {["nequi", "daviplata", "banco"].includes(paymentMethod) && (
                <div className="glass p-4 rounded-lg bg-primary/10 border border-primary/30">
                  <p className="text-xs font-semibold text-foreground mb-3 flex items-center gap-2">
                    <AlertCircle size={14} /> Comprobante Requerido
                  </p>

                  {uploadedPhoto && (
                    <div className="w-full h-24 rounded-lg overflow-hidden mb-2 bg-white/30">
                      <img
                        src={uploadedPhoto || "/placeholder.svg"}
                        alt="Comprobante"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <label className="glass px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-colors text-sm">
                    <Upload size={16} />
                    <span className="font-semibold text-foreground flex-1">
                      {uploadedPhoto ? "Cambiar" : "Subir foto"}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handlePhotoCapture}
                      className="hidden"
                    />
                  </label>

                  {uploadedPhoto && <p className="text-xs text-green-600 mt-2">✓ Comprobante cargado</p>}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddPayment}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-semibold"
              >
                Confirmar Pago
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
