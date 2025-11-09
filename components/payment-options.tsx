"use client"

import type React from "react"

import { motion } from "framer-motion"
import { CreditCard, Banknote, Smartphone, AlertCircle, Navigation } from "lucide-react"
import { useState } from "react"

interface PaymentOptionsProps {
  amount: number
  onPaymentSelect: (method: "nequi" | "daviplata" | "banco" | "cash") => void
  onPhotoUpload?: (method: string, file: File) => void
  showRouteButton?: boolean
  clientGPS?: { lat: number; lon: number }
  onTraceRoute?: () => void
}

export default function PaymentOptions({
  amount,
  onPaymentSelect,
  onPhotoUpload,
  showRouteButton = false,
  clientGPS,
  onTraceRoute,
}: PaymentOptionsProps) {
  const [selectedMethod, setSelectedMethod] = useState<"nequi" | "daviplata" | "banco" | "cash" | null>(null)
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null)
  const [showPhotoUpload, setShowPhotoUpload] = useState(false)

  const paymentMethods = [
    {
      id: "nequi" as const,
      name: "Nequi",
      icon: Smartphone,
      description: "Paga con tu billetera digital",
      color: "from-orange-400 to-orange-500",
      requiresPhoto: true,
    },
    {
      id: "daviplata" as const,
      name: "Daviplata",
      icon: Smartphone,
      description: "Transferencia Daviplata",
      color: "from-purple-400 to-purple-500",
      requiresPhoto: true,
    },
    {
      id: "banco" as const,
      name: "Transferencia Bancaria",
      icon: CreditCard,
      description: "Transferencia entre bancos",
      color: "from-blue-400 to-blue-500",
      requiresPhoto: true,
    },
    {
      id: "cash" as const,
      name: "Efectivo",
      icon: Banknote,
      description: "Pago al distribuidor",
      color: "from-green-400 to-green-500",
      requiresPhoto: false,
    },
  ]

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && selectedMethod) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setUploadedPhoto(event.target?.result as string)
      }
      reader.readAsDataURL(file)
      onPhotoUpload?.(selectedMethod, file)
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
      <div>
        <p className="font-semibold text-foreground mb-2">Selecciona forma de pago</p>
        <p className="text-sm text-muted-foreground">
          Monto a pagar: <span className="font-bold text-primary">${amount.toFixed(2)}</span>
        </p>
      </div>

      <div className="grid gap-3">
        {paymentMethods.map((method) => {
          const Icon = method.icon
          const isSelected = selectedMethod === method.id

          return (
            <motion.button
              key={method.id}
              variants={item}
              onClick={() => {
                setSelectedMethod(method.id)
                setShowPhotoUpload(method.requiresPhoto)
                onPaymentSelect(method.id)
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`glass p-4 rounded-2xl transition-all border-2 ${
                isSelected ? "border-primary bg-primary/10" : "border-transparent"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${method.color}`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-foreground">{method.name}</p>
                  <p className="text-xs text-muted-foreground">{method.description}</p>
                </div>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>

      {selectedMethod && showPhotoUpload && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-4 rounded-2xl bg-primary/10 border border-primary/30"
        >
          <div className="flex items-start gap-2 mb-3">
            <AlertCircle size={16} className="text-primary flex-shrink-0 mt-0.5" />
            <p className="text-xs font-semibold text-foreground">Comprobante de Pago Requerido</p>
          </div>

          {uploadedPhoto && (
            <div className="w-full h-32 rounded-lg overflow-hidden mb-3 bg-white/30">
              <img src={uploadedPhoto || "/placeholder.svg"} alt="Comprobante" className="w-full h-full object-cover" />
            </div>
          )}

          <label className="glass px-4 py-3 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-colors">
            <span className="text-2xl">📷</span>
            <span className="text-sm font-semibold text-foreground flex-1">
              {uploadedPhoto ? "Cambiar foto" : "Tomar o subir foto"}
            </span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handlePhotoCapture}
              className="hidden"
            />
          </label>

          {uploadedPhoto && <p className="text-xs text-green-600 mt-2">✓ Comprobante cargado correctamente</p>}
        </motion.div>
      )}

      {selectedMethod && !showPhotoUpload && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-4 rounded-2xl bg-primary/10 border border-primary/30"
        >
          <p className="text-sm text-foreground">
            <span className="font-semibold">Método seleccionado:</span>{" "}
            {paymentMethods.find((m) => m.id === selectedMethod)?.name}
          </p>
          <p className="text-xs text-muted-foreground mt-1">Procederá al pago en el siguiente paso</p>
        </motion.div>
      )}

      {showRouteButton && clientGPS && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onTraceRoute}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full glass p-3 rounded-lg border border-primary/30 text-foreground font-semibold flex items-center justify-center gap-2 hover:bg-primary/10 transition-colors"
        >
          <Navigation size={18} />
          Trazar Ruta a Cliente
        </motion.button>
      )}
    </motion.div>
  )
}
