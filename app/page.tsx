"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Moon, Sun } from "lucide-react"
import HomeScreen from "@/components/screens/home-screen"
import ProductDetailScreen from "@/components/screens/product-detail-screen"
import CartScreen from "@/components/screens/cart-screen"
import ProfileScreen from "@/components/screens/profile-screen"
import AdminScreen from "@/components/screens/admin-screen"
import BottomNav from "@/components/bottom-nav"

type Screen = "home" | "product" | "cart" | "profile" | "admin"

export default function Page() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [backgroundImage, setBackgroundImage] = useState("")

  const handleProductSelect = (product: any) => {
    setSelectedProduct(product)
    setCurrentScreen("product")
  }

  const handleGoToCart = () => {
    setCurrentScreen("cart")
  }

  const handleBackgroundChange = () => {
    const backgrounds = [
      "linear-gradient(135deg, #05ff82ff 0%, #9fd7fcff 100%)",
      "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
      "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      "linear-gradient(135deg, #ffd89b 0%, #19547b 100%)",
      "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
      "linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)",
    ]
    const randomBg = backgrounds[Math.floor(Math.random() * backgrounds.length)]
    setBackgroundImage(randomBg)
  }

  const bgStyle = backgroundImage ? { background: backgroundImage } : undefined

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${isDarkMode ? "dark bg-black" : ""}`}
      style={isDarkMode ? undefined : bgStyle}
    >
      <div className="mx-auto max-w-md pb-24">
        <div className="fixed top-22 right-4 z-40 flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="glass p-3 rounded-full shadow-lg"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleBackgroundChange}
            className="glass p-3 rounded-full shadow-lg"
          >
            <span className="text-lg">🎨</span>
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          {currentScreen === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <HomeScreen
                onProductSelect={handleProductSelect}
                onCartClick={handleGoToCart}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}

          {currentScreen === "product" && selectedProduct && (
            <motion.div
              key="product"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ProductDetailScreen
                product={selectedProduct}
                onBack={() => setCurrentScreen("home")}
                onAddToCart={handleGoToCart}
              />
            </motion.div>
          )}

          {currentScreen === "cart" && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CartScreen onBack={() => setCurrentScreen("home")} />
            </motion.div>
          )}

          {currentScreen === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileScreen onBack={() => setCurrentScreen("home")} />
            </motion.div>
          )}

          {currentScreen === "admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <AdminScreen onBack={() => setCurrentScreen("home")} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  )
}
