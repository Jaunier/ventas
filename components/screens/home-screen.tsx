"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingCart, Search, X } from "lucide-react"
import ProductCard from "@/components/product-card"
import PromotionsBanner from "@/components/promotions-banner"
import { products, categories } from "@/lib/data"
import RightSideCategoryMenu from "@/components/right-side-category-menu"

interface HomeScreenProps {
  onProductSelect: (product: any) => void
  onCartClick: () => void
  isDarkMode: boolean
}

export default function HomeScreen({ onProductSelect, onCartClick, isDarkMode }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<string[]>(["all"])
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory.includes("all") || selectedCategory.includes(product.category)
    const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return categoryMatch && searchMatch
  })

  const toggleCategory = (categoryId: string) => {
    if (categoryId === "all") {
      setSelectedCategory(["all"])
    } else {
      setSelectedCategory((prev) => {
        const newSelection = prev.filter((c) => c !== "all")
        if (newSelection.includes(categoryId)) {
          return newSelection.filter((c) => c !== categoryId)
        } else {
          return [...newSelection, categoryId]
        }
      })
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="min-h-screen pt-8 px-4">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex items-start justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-1">Láctea Premium</h1>
          <p className="text-sm text-muted-foreground">Productos frescos de calidad</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onCartClick}
          className="glass p-3 text-primary hover:bg-white/50 transition-all"
        >
          <ShoppingCart size={24} />
        </motion.button>
      </motion.div>

      <PromotionsBanner />

      {/* Banner destacado */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-8 glass gradient-warm p-6 rounded-3xl overflow-hidden relative"
      >
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-foreground mb-2">Fresco y Natural</h2>
          <p className="text-sm text-muted-foreground mb-4">Entregado directo de la granja a tu puerta</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:shadow-lg transition-all"
          >
            Explorar
          </motion.button>
        </div>
      </motion.div>

      {/* Barra de búsqueda */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-6 glass p-3 rounded-2xl flex items-center gap-2"
      >
        <Search size={20} className="text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar productos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery("")} className="text-muted-foreground hover:text-foreground">
            <X size={20} />
          </button>
        )}
      </motion.div>

      {/* Grid de productos */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          {selectedCategory.includes("all")
            ? "Productos Destacados"
            : selectedCategory.map((catId) => categories.find((c) => c.id === catId)?.name).join(", ")}
        </h3>
        {filteredProducts.length > 0 ? (
          <motion.div variants={container} initial={{ opacity: 1 }} animate="show" className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <motion.div key={product.id} variants={item}>
                <ProductCard product={product} onSelect={() => onProductSelect(product)} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-8 rounded-2xl text-center">
            <p className="text-muted-foreground">No se encontraron productos que coincidan con tu búsqueda.</p>
          </motion.div>
        )}
      </div>

      <RightSideCategoryMenu
        categories={categories}
        selectedCategories={selectedCategory}
        onToggleCategory={toggleCategory}
        isDarkMode={isDarkMode}
      />
    </div>
  )
}
