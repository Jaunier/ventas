"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Plus, X, Trash2, Zap } from "lucide-react"
import { useState } from "react"
import { products } from "@/lib/data"

interface PromotionFormData {
  name: string
  description: string
  discount: number
  expirationDate: string
  applicableProducts: number[]
  active: boolean
}

export default function PromotionsManager() {
  const [promotions, setPromotions] = useState<PromotionFormData[]>([])
  const [showModal, setShowModal] = useState(false)
  const [creationType, setCreationType] = useState<"manual" | "expiring">("manual")
  const [formData, setFormData] = useState<PromotionFormData>({
    name: "",
    description: "",
    discount: 0,
    expirationDate: "",
    applicableProducts: [],
    active: true,
  })
  const [selectedProducts, setSelectedProducts] = useState<number[]>([])

  const expiringProducts = products.filter((p) => {
    if (!p.expirationDate) return false
    const expDate = new Date(p.expirationDate)
    const today = new Date()
    const diffTime = expDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 && diffDays <= 3
  })

  const handleCreatePromotion = () => {
    if (!formData.name || !formData.expirationDate || selectedProducts.length === 0) {
      alert("Por favor completa todos los campos y selecciona al menos un producto")
      return
    }

    const newPromo = {
      ...formData,
      applicableProducts: selectedProducts,
    }

    setPromotions([...promotions, newPromo])
    setFormData({
      name: "",
      description: "",
      discount: 0,
      expirationDate: "",
      applicableProducts: [],
      active: true,
    })
    setSelectedProducts([])
    setShowModal(false)
    alert("Promoción creada exitosamente")
  }

  const handleAutoCreateExpiring = () => {
    if (expiringProducts.length === 0) {
      alert("No hay productos próximos a vencer")
      return
    }

    const newPromo: PromotionFormData = {
      name: "Descuento por Vencimiento Próximo",
      description: `Promoción automática para productos vencimiento en 3 días`,
      discount: 25,
      expirationDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      applicableProducts: expiringProducts.map((p) => p.id),
      active: true,
    }

    setPromotions([...promotions, newPromo])
    alert("Promoción automática creada para productos próximos a vencer")
  }

  const handleDeletePromotion = (index: number) => {
    setPromotions(promotions.filter((_, i) => i !== index))
  }

  const toggleProductSelection = (productId: number) => {
    setSelectedProducts((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    )
  }

  return (
    <div className="space-y-4">
      {/* Botones de acción */}
      <div className="flex gap-2 flex-wrap">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setCreationType("manual")
            setShowModal(true)
          }}
          className="glass px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 bg-primary/20 text-primary border border-primary/50"
        >
          <Plus size={16} />
          Crear Promoción Manual
        </motion.button>

        {expiringProducts.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAutoCreateExpiring}
            className="glass px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 bg-orange-500/20 text-orange-600 border border-orange-500/50"
          >
            <Zap size={16} />
            Auto-crear ({expiringProducts.length} próximos)
          </motion.button>
        )}
      </div>

      {/* Listado de promociones */}
      {promotions.length === 0 ? (
        <div className="glass p-8 rounded-2xl text-center">
          <p className="text-muted-foreground">No hay promociones creadas aún</p>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
          {promotions.map((promo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-4 rounded-2xl"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{promo.name}</h4>
                  <p className="text-sm text-muted-foreground">{promo.description}</p>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span>
                      Descuento: <span className="font-bold text-primary">{promo.discount}%</span>
                    </span>
                    <span>
                      Productos: <span className="font-bold text-foreground">{promo.applicableProducts.length}</span>
                    </span>
                    <span>
                      Válido hasta: <span className="font-bold text-foreground">{promo.expirationDate}</span>
                    </span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDeletePromotion(index)}
                  className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg"
                >
                  <Trash2 size={18} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Modal de creación */}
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
              className="w-full max-w-md glass rounded-t-3xl p-6 space-y-4 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between sticky top-0">
                <h2 className="text-xl font-bold text-foreground">Crear Promoción</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-white/30 rounded-lg"
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Nombre */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nombre de la Promoción</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ej: Descuento Leche"
                  className="w-full glass px-4 py-3 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                />
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Descripción</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe la promoción..."
                  className="w-full glass px-4 py-3 rounded-lg text-foreground placeholder-muted-foreground outline-none resize-none"
                  rows={3}
                />
              </div>

              {/* Descuento */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Descuento (%)</label>
                <input
                  type="number"
                  value={formData.discount}
                  onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
                  placeholder="25"
                  min="1"
                  max="100"
                  className="w-full glass px-4 py-3 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                />
              </div>

              {/* Fecha de vencimiento */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Fecha de Vencimiento</label>
                <input
                  type="date"
                  value={formData.expirationDate}
                  onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })}
                  className="w-full glass px-4 py-3 rounded-lg text-foreground outline-none"
                />
              </div>

              {/* Seleccionar productos */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Productos Aplicables</label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {products.map((product) => (
                    <motion.label
                      key={product.id}
                      whileHover={{ scale: 1.02 }}
                      className="glass p-3 rounded-lg flex items-center gap-2 cursor-pointer border-2"
                      style={{
                        borderColor: selectedProducts.includes(product.id) ? "hsl(var(--primary))" : "transparent",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={() => toggleProductSelection(product.id)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-foreground text-sm">{product.name}</p>
                        <p className="text-xs text-muted-foreground">${product.price.toFixed(2)}</p>
                      </div>
                    </motion.label>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCreatePromotion}
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-lg font-semibold"
              >
                Crear Promoción
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
