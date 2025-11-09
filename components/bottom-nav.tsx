"use client"

import { motion } from "framer-motion"
import { Home, ShoppingCart, User, Settings } from "lucide-react"

type Screen = "home" | "product" | "cart" | "profile" | "admin"

interface BottomNavProps {
  currentScreen: Screen
  onNavigate: (screen: Screen) => void
}

export default function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: "home", label: "Inicio", icon: Home },
    { id: "cart", label: "Carrito", icon: ShoppingCart },
    { id: "profile", label: "Perfil", icon: User },
    { id: "admin", label: "Admin", icon: Settings },
  ] as const

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="fixed bottom-0 left-0 right-0 mx-auto max-w-md glass border-t border-white/20 backdrop-blur-xl"
    >
      <div className="flex items-center justify-around px-6 py-4">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = currentScreen === id
          return (
            <motion.button
              key={id}
              onClick={() => onNavigate(id as Screen)}
              className="flex flex-col items-center gap-1 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{
                  color: isActive ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))",
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                <Icon size={24} />
              </motion.div>
              <span className={`text-xs ${isActive ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                {label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
