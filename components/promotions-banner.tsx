"use client"

import { motion } from "framer-motion"
import { AlertCircle, TrendingDown } from "lucide-react"
import { promotions, products } from "@/lib/data"

interface PromotionsBannerProps {
  userId?: string
}

export default function PromotionsBanner({ userId }: PromotionsBannerProps) {
  const expiringPromos = products
    .filter((p) => p.promotion && p.expirationDate)
    .map((p) => {
      const promo = promotions.find((pr) => pr.id === p.promotion)
      const expDate = new Date(p.expirationDate!)
      const daysUntilExp = Math.ceil((expDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
      return { product: p, promo, daysUntilExp }
    })
    .filter((item) => item.daysUntilExp <= 3 && item.daysUntilExp > 0)
    .sort((a, b) => a.daysUntilExp - b.daysUntilExp)

  if (expiringPromos.length === 0) {
    return null
  }

  return (
    <div className="space-y-3 mb-6">
      {expiringPromos.map((item, index) => (
        <motion.div
          key={item.product.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="glass p-4 rounded-2xl border-l-4 border-orange-400 bg-gradient-to-r from-orange-500/10 to-transparent"
        >
          <div className="flex items-start gap-3">
            <AlertCircle size={20} className="text-orange-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-foreground">{item.product.name}</h4>
                <span className="text-xs bg-orange-500/20 text-orange-600 px-2 py-1 rounded-full">
                  Vence en {item.daysUntilExp} día{item.daysUntilExp > 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingDown size={16} className="text-primary" />
                <p className="text-sm text-muted-foreground">
                  {item.promo?.name} -{item.promo?.discount}%
                </p>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="line-through text-xs text-muted-foreground">${item.product.price.toFixed(2)}</p>
              <p className="font-bold text-primary">
                ${(item.product.price * (1 - (item.promo?.discount || 0) / 100)).toFixed(2)}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
