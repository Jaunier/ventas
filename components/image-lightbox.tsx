"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

interface ImageLightboxProps {
  isOpen: boolean
  image: string
  productName: string
  description: string
  expirationDate?: string
  price: number
  onClose: () => void
}

export default function ImageLightbox({
  isOpen,
  image,
  productName,
  description,
  expirationDate,
  price,
  onClose,
}: ImageLightboxProps) {
  const isExpired = expirationDate && new Date(expirationDate) < new Date()
  const daysUntilExpiry = expirationDate
    ? Math.ceil((new Date(expirationDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full overflow-hidden"
          >
            {/* Encabezado con botón cerrar */}
            <div className="relative h-80 bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center overflow-hidden">
              <img src={image || "/placeholder.svg"} alt={productName} className="w-full h-full object-cover" />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="absolute top-4 right-4 glass p-2 rounded-full backdrop-blur-md"
              >
                <X size={20} className="text-foreground" />
              </motion.button>
            </div>

            {/* Contenido */}
            <div className="p-6 space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">{productName}</h2>
                <p className="text-foreground/70 text-sm">{description}</p>
              </div>

              {/* Información de vencimiento */}
              {expirationDate && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-xl ${
                    isExpired
                      ? "bg-red-100"
                      : daysUntilExpiry && daysUntilExpiry <= 3
                        ? "bg-yellow-100"
                        : "bg-green-100"
                  }`}
                >
                  <p className="text-xs font-semibold text-foreground mb-1">Fecha de Vencimiento</p>
                  <p
                    className={`text-sm font-bold ${
                      isExpired
                        ? "text-red-600"
                        : daysUntilExpiry && daysUntilExpiry <= 3
                          ? "text-yellow-700"
                          : "text-green-700"
                    }`}
                  >
                    {new Date(expirationDate).toLocaleDateString("es-CO")}
                    {daysUntilExpiry && !isExpired && <span className="ml-2 text-xs">({daysUntilExpiry} días)</span>}
                  </p>
                </motion.div>
              )}

              {/* Precio */}
              <div className="pt-2 border-t border-foreground/10">
                <p className="text-sm text-muted-foreground">Precio unitario</p>
                <p className="text-3xl font-bold text-primary">${price.toFixed(2)}</p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-white py-3 rounded-xl font-semibold"
              >
                Cerrar
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
