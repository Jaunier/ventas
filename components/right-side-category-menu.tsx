"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Filter, X } from "lucide-react"

interface Category {
  id: string
  name: string
  icon: string
}

interface RightSideCategoryMenuProps {
  categories: Category[]
  selectedCategories: string[]
  onToggleCategory: (categoryId: string) => void
  isDarkMode: boolean
}

export default function RightSideCategoryMenu({
  categories,
  selectedCategories,
  onToggleCategory,
  isDarkMode,
}: RightSideCategoryMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  const menuVariants = {
    closed: { x: "100%", opacity: 0 },
    open: { x: 0, opacity: 1 },
  }

  return (
    <>
      {/* Botón para abrir el menú */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed top-72 right-4 z-30 glass p-3 rounded-full shadow-lg text-primary"
        aria-label="Abrir filtro de categorías"
      >
        <Filter size={22} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Fondo oscuro al abrir */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/0 backdrop-blur-sm z-40"
            />

            {/* Panel del menú */}
            <motion.div
              key="category-menu"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className={`fixed top-3 right-20 max-w-xs p-6 z-50 rounded-xl ${
                isDarkMode ? "" : "glass-m"
              }`}
            
              /*className={`fixed top-0 right-0 h-full w-full max-w-xs p-6 z-50 ${ */
                /*isDarkMode ? "glass-dark" : "glass"
              }`}*/


            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-foreground">Categorías</h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/20 rounded-full"
                  aria-label="Cerrar menú"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category.id}>
                    <motion.button
                      onClick={() => onToggleCategory(category.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full text-left p-3 rounded-xl transition-all flex items-center gap-3 ${
                        selectedCategories.includes(category.id)
                          ? "bg-primary/30 text-primary border border-primary/50"
                          : "hover:bg-white/20 dark:hover:bg-white/10"
                      }`}
                    >
                      <span className="text-2xl">{category.icon}</span>
                      <span className="font-semibold">{category.name}</span>
                      {selectedCategories.includes(category.id) && (
                        <span className="ml-auto text-primary">✓</span>
                      )}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
