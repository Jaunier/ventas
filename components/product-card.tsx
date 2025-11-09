"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { useState } from "react"

interface ProductCardProps {
  product: {
    id: number
    name: string
    price: number
    image: string
    category: string
  }
  onSelect: () => void
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <motion.div whileHover={{ y: -8 }} whileTap={{ scale: 0.98 }} onClick={onSelect} className="cursor-pointer group">
      <div className="glass p-3 rounded-2xl h-full relative overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Favorite button */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation()
            setIsFavorite(!isFavorite)
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-3 right-3 z-10 p-2 glass-sm rounded-full backdrop-blur-xl"
        >
          <motion.div
            animate={{
              color: isFavorite ? "#e85d5d" : "hsl(var(--muted-foreground))",
              scale: isFavorite ? 1.2 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
          </motion.div>
        </motion.button>

        {/* Product image */}
        <div className="w-full h-28 mb-3 relative rounded-xl overflow-hidden bg-gradient-to-br from-accent/30 to-primary/20 flex items-center justify-center">
          <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
        </div>

        {/* Product info */}
        <div className="relative z-10">
          <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
          <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-2">{product.name}</h3>
          <div className="flex items-end justify-between">
            <span className="text-lg font-bold text-primary">${product.price}</span>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-xs px-2 py-1 glass-sm rounded-lg text-foreground font-semibold cursor-pointer hover:bg-primary/20 transition-colors"
            >
              Agregar
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
