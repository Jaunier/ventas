"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Trash2, Plus, Minus, Download, AlertCircle, Upload } from "lucide-react"
import { useState } from "react"
import ImageLightbox from "../image-lightbox"
import ReceiptGenerator from "../receipt-generator"

interface CartScreenProps {
  onBack: () => void
}

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  description: string
  expirationDate?: string
}

const initialCartItems: CartItem[] = [
  {
    id: 1,
    name: "Leche Integral Orgánica",
    price: 4.99,
    quantity: 2,
    image: "/glass-of-fresh-milk.png",
    description: "Leche cremosa y completa de vacas alimentadas con pasto",
    expirationDate: "2024-11-08",
  },
  {
    id: 3,
    name: "Yogur Griego",
    price: 6.49,
    quantity: 1,
    image: "/bowl-of-greek-yogurt.jpg",
    description: "Yogur espeso, cremoso y repleto de proteína",
    expirationDate: "2024-11-05",
  },
]

export default function CartScreen({ onBack }: CartScreenProps) {
  const [paymentMethod, setPaymentMethod] = useState<"full" | "partial" | "pending">("full")
  const [paymentType, setPaymentType] = useState<"cash" | "nequi" | "daviplata" | "banco">("cash")
  const [items, setItems] = useState<CartItem[]>(initialCartItems)
  const [selectedImage, setSelectedImage] = useState<{
    image: string
    productName: string
    description: string
    expirationDate?: string
    price: number
  } | null>(null)
  const [showReceipt, setShowReceipt] = useState(false)
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)
  const [orderConfirmed, setOrderConfirmed] = useState(false)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const amountPaid = paymentMethod === "full" ? total : paymentMethod === "partial" ? total / 2 : 0
  const pendingAmount = total - amountPaid

  const expiringProducts = items.filter((item) => {
    if (!item.expirationDate) return false
    const days = Math.ceil((new Date(item.expirationDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    return days <= 3 && days > 0
  })

  const handleQuantityChange = (id: number, change: number) => {
    setItems(
      items
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const handleRemoveItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const handleImageClick = (item: CartItem) => {
    setSelectedImage({
      image: item.image,
      productName: item.name,
      description: item.description,
      expirationDate: item.expirationDate,
      price: item.price,
    })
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

  const handlePaymentConfirm = () => {
    console.log("[v0] Pago confirmado:", {
      metodo: paymentMethod,
      tipo: paymentType,
      monto: amountPaid,
      saldo: pendingAmount,
      foto: uploadedPhoto ? "Adjunta" : "No requerida",
    })
    setOrderConfirmed(true)
    setTimeout(() => {
      setOrderConfirmed(false)
      setShowPaymentModal(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen pt-6 px-4 pb-20">
      {/* Encabezado */}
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
        <h1 className="text-2xl font-bold text-foreground">Carrito de Compras</h1>
      </motion.div>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-2xl text-center"
        >
          <p className="text-muted-foreground text-lg">Tu carrito está vacío</p>
        </motion.div>
      ) : (
        <>
          {expiringProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-4 rounded-2xl bg-amber-50/20 border border-amber-200/50 mb-6"
            >
              <div className="flex items-start gap-2">
                <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-amber-700">Productos próximos a vencer</p>
                  <p className="text-sm text-amber-600 mt-1">{expiringProducts.map((p) => p.name).join(", ")}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Cart Items con miniaturas */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3 mb-8">
            {items.map((item) => (
              <motion.div key={item.id} layout className="glass p-4 rounded-2xl flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => handleImageClick(item)}
                  className="flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform"
                  />
                </motion.button>

                {/* Información del producto */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground truncate">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">${item.price}</p>
                  {item.expirationDate && (
                    <p className="text-xs text-amber-600 mt-1">
                      Vence: {new Date(item.expirationDate).toLocaleDateString("es-CO")}
                    </p>
                  )}
                </div>

                {/* Controles de cantidad */}
                <div className="flex items-center gap-2 bg-white/30 rounded-lg p-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleQuantityChange(item.id, -1)}
                    className="p-1 hover:bg-white/20 rounded"
                  >
                    <Minus size={16} />
                  </motion.button>
                  <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleQuantityChange(item.id, 1)}
                    className="p-1 hover:bg-white/20 rounded"
                  >
                    <Plus size={16} />
                  </motion.button>
                </div>

                {/* Botón eliminar */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleRemoveItem(item.id)}
                  className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <Trash2 size={16} className="text-red-500" />
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          {/* Opciones de pago */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <h3 className="font-semibold text-foreground mb-3">Método de Pago</h3>
            <div className="space-y-2">
              {[
                { id: "full", label: "Pagar Ahora", desc: "Pago completo hoy" },
                { id: "partial", label: "Pago Parcial", desc: "Paga 50% ahora, 50% después" },
                { id: "pending", label: "Saldo Pendiente", desc: "Pagar después" },
              ].map(({ id, label, desc }) => (
                <motion.button
                  key={id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPaymentMethod(id as any)}
                  className={`w-full p-4 rounded-2xl text-left transition-all ${
                    paymentMethod === id ? "glass gradient-warm border-2 border-primary" : "glass hover:bg-white/50"
                  }`}
                >
                  <p className="font-semibold text-foreground">{label}</p>
                  <p className="text-sm text-muted-foreground">{desc}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {paymentMethod === "full" || paymentMethod === "partial" ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <h3 className="font-semibold text-foreground mb-3">Selecciona Forma de Pago</h3>
              <div className="space-y-2">
                {[
                  { id: "cash", label: "Efectivo", icon: "💵" },
                  { id: "nequi", label: "Nequi", icon: "📱" },
                  { id: "daviplata", label: "Daviplata", icon: "🏦" },
                  { id: "banco", label: "Transferencia Bancaria", icon: "🏛️" },
                ].map(({ id, label, icon }) => (
                  <motion.button
                    key={id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPaymentType(id as any)}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      paymentType === id
                        ? "glass bg-primary/20 border-2 border-primary"
                        : "glass border border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{icon}</span>
                      <span className="font-semibold text-foreground">{label}</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : null}

          {["nequi", "daviplata", "banco"].includes(paymentType) &&
            (paymentMethod === "full" || paymentMethod === "partial") && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-4 rounded-2xl bg-primary/10 border border-primary/30 mb-8"
              >
                <div className="flex items-start gap-2 mb-3">
                  <AlertCircle size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm font-semibold text-foreground">Comprobante de Pago Requerido</p>
                </div>

                {uploadedPhoto && (
                  <div className="w-full h-32 rounded-lg overflow-hidden mb-3 bg-white/30">
                    <img
                      src={uploadedPhoto || "/placeholder.svg"}
                      alt="Comprobante"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <label className="glass px-4 py-3 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-colors">
                  <Upload size={18} />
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

          {/* Resumen de pedido */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-4 rounded-2xl mb-8"
          >
            <div className="space-y-2 mb-4 pb-4 border-b border-white/20">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Impuesto (10%)</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-foreground">Total</span>
              <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
            </div>
          </motion.div>

          <AnimatePresence>
            {showReceipt && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-end p-4"
              >
                <motion.div
                  initial={{ y: 200 }}
                  animate={{ y: 0 }}
                  exit={{ y: 200 }}
                  className="w-full max-w-md bg-white rounded-t-3xl max-h-[80vh] overflow-y-auto"
                >
                  <div className="p-6">
                    <ReceiptGenerator
                      items={items.map((item) => ({
                        id: item.id,
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price,
                        total: item.price * item.quantity,
                        expirationDate: item.expirationDate,
                      }))}
                      subtotal={subtotal}
                      tax={tax}
                      total={total}
                      paymentMethod={paymentMethod}
                      amountPaid={amountPaid}
                      pendingAmount={pendingAmount}
                      onClose={() => setShowReceipt(false)}
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showPaymentModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end p-4"
              >
                <motion.div
                  initial={{ y: 300 }}
                  animate={{ y: 0 }}
                  exit={{ y: 300 }}
                  className="w-full max-w-md glass rounded-t-3xl p-6 max-h-[90vh] overflow-y-auto"
                >
                  <h2 className="text-2xl font-bold text-foreground mb-6">Resumen de Pago</h2>

                  <div className="glass p-4 rounded-2xl bg-primary/10 border border-primary/30 mb-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Total del Pedido:</span>
                        <span className="text-xl font-bold text-foreground">${total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-white/20">
                        <span className="text-muted-foreground">Tipo de Pago:</span>
                        <span className="font-semibold text-foreground">
                          {paymentMethod === "full"
                            ? "Pago Completo"
                            : paymentMethod === "partial"
                              ? "Pago Parcial (50%)"
                              : "Abono"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">A Pagar Hoy:</span>
                        <span className="text-lg font-bold text-primary">${amountPaid.toFixed(2)}</span>
                      </div>
                      {pendingAmount > 0 && (
                        <div className="flex justify-between items-center bg-orange-500/20 p-3 rounded-lg">
                          <span className="font-semibold text-orange-600">Saldo Pendiente:</span>
                          <span className="text-lg font-bold text-orange-600">${pendingAmount.toFixed(2)}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold text-foreground mb-3">Método de Pago</h3>
                    <div className="space-y-2">
                      {[
                        { id: "cash", label: "Efectivo", icon: "💵" },
                        { id: "nequi", label: "Nequi", icon: "📱" },
                        { id: "daviplata", label: "Daviplata", icon: "🏦" },
                        { id: "banco", label: "Transferencia Bancaria", icon: "🏛️" },
                      ].map(({ id, label, icon }) => (
                        <motion.button
                          key={id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setPaymentType(id as any)}
                          className={`w-full p-3 rounded-lg text-left transition-all ${
                            paymentType === id
                              ? "glass bg-primary/20 border-2 border-primary"
                              : "glass border border-white/20"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span>{icon}</span>
                            <span className="font-semibold text-foreground">{label}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {["nequi", "daviplata", "banco"].includes(paymentType) && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="glass p-4 rounded-2xl bg-blue-500/10 border border-blue-200/30 mb-6"
                    >
                      <p className="text-xs font-semibold text-blue-600 mb-3">Se requiere comprobante de pago</p>
                      {uploadedPhoto && (
                        <div className="w-full h-24 rounded-lg overflow-hidden mb-3">
                          <img
                            src={uploadedPhoto || "/placeholder.svg"}
                            alt="Comprobante"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <label className="glass px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/20 text-sm">
                        <Upload size={16} />
                        <span className="font-semibold flex-1">
                          {uploadedPhoto ? "Cambiar foto" : "Subir comprobante"}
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
                    </motion.div>
                  )}

                  {orderConfirmed ? (
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      className="glass p-6 rounded-2xl bg-green-500/20 border border-green-200/50 text-center"
                    >
                      <p className="text-2xl mb-2">✓</p>
                      <p className="font-bold text-green-600">Pago confirmado</p>
                    </motion.div>
                  ) : (
                    <div className="space-y-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handlePaymentConfirm}
                        disabled={["nequi", "daviplata", "banco"].includes(paymentType) && !uploadedPhoto}
                        className="w-full bg-gradient-to-r from-primary to-primary/80 text-white py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Confirmar Pago ${amountPaid.toFixed(2)}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowPaymentModal(false)}
                        className="w-full glass py-3 rounded-lg font-semibold text-foreground"
                      >
                        Cancelar
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Botones de acción */}
          <div className="space-y-3">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowReceipt(true)}
              className="w-full bg-gradient-to-r from-blue-400 to-blue-500 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Download size={20} />
              Ver Recibo
            </motion.button>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowPaymentModal(true)}
              className="w-full bg-gradient-to-r from-green-400 to-green-500 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition-all"
            >
              Proceder al Pago
            </motion.button>
          </div>
        </>
      )}

      {/* Image Lightbox */}
      <ImageLightbox
        isOpen={!!selectedImage}
        image={selectedImage?.image || ""}
        productName={selectedImage?.productName || ""}
        description={selectedImage?.description || ""}
        expirationDate={selectedImage?.expirationDate}
        price={selectedImage?.price || 0}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  )
}
