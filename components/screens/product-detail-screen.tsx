"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Plus, Minus, ShoppingCart, Heart } from "lucide-react"
import { useState } from "react"

interface ProductDetailScreenProps {
  product: {
    id: number
    name: string
    description: string
    price: number
    image: string
    category: string
  }
  onBack: () => void
  onAddToCart: () => void
}

export default function ProductDetailScreen({ product, onBack, onAddToCart }: ProductDetailScreenProps) {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const benefitsEs = ["100% Orgánico", "Fresco Diario", "Sin Aditivos"]

  return (
    <div className="min-h-screen pt-6 px-4">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="glass p-3 rounded-full"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <span className="text-sm font-semibold text-muted-foreground">Detalles del Producto</span>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsFavorite(!isFavorite)}
          className="glass p-3 rounded-full"
        >
          <Heart
            size={20}
            fill={isFavorite ? "currentColor" : "none"}
            color={isFavorite ? "#e85d5d" : "currentColor"}
          />
        </motion.button>
      </motion.div>

      {/* Product Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass gradient-warm p-8 rounded-3xl mb-8 h-64 flex items-center justify-center overflow-hidden"
      >
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover rounded-2xl"
        />
      </motion.div>

      {/* Información del producto */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
            <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Precio</p>
            <p className="text-2xl font-bold text-primary">${product.price}</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
      </motion.div>

      {/* Quantity Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass p-4 rounded-2xl mb-8"
      >
        <p className="text-sm font-semibold text-foreground mb-4">Cantidad</p>
        <div className="flex items-center justify-between bg-white/30 rounded-xl p-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-2 hover:bg-white/30 rounded-lg transition-colors"
          >
            <Minus size={20} />
          </motion.button>
          <span className="text-lg font-bold text-foreground w-12 text-center">{quantity}</span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setQuantity(quantity + 1)}
            className="p-2 hover:bg-white/30 rounded-lg transition-colors"
          >
            <Plus size={20} />
          </motion.button>
        </div>
      </motion.div>

      {/* Beneficios */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass p-4 rounded-2xl mb-8"
      >
        <p className="text-sm font-semibold text-foreground mb-3">Beneficios</p>
        <div className="space-y-2">
          {benefitsEs.map((benefit, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm text-muted-foreground">{benefit}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Botón agregar al carrito */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onAddToCart}
        className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all mb-6"
      >
        <ShoppingCart size={20} />
        Agregar al Carrito - ${(product.price * quantity).toFixed(2)}
      </motion.button>
    </div>
  )
}
