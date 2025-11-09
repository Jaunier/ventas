"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Plus, Edit2, Trash2, X, Phone, Mail, MapPin } from "lucide-react"
import { useState } from "react"
import { sellers as initialSellers } from "@/lib/data"

interface SellersManagerProps {
  onBack: () => void
}

export default function SellersManager({ onBack }: SellersManagerProps) {
  const [sellers, setSellers] = useState(initialSellers)
  const [showModal, setShowModal] = useState(false)
  const [editingSeller, setEditingSeller] = useState<(typeof sellers)[0] | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    assignedSectors: [] as string[],
  })

  const allSectors = ["Centro", "Sur", "Norte", "Este", "Oeste"]

  const handleOpenModal = (seller?: (typeof sellers)[0]) => {
    if (seller) {
      setEditingSeller(seller)
      setFormData({
        name: seller.name,
        email: seller.email,
        phone: seller.phone,
        assignedSectors: seller.assignedSectors,
      })
    } else {
      setEditingSeller(null)
      setFormData({
        name: "",
        email: "",
        phone: "",
        assignedSectors: [],
      })
    }
    setShowModal(true)
  }

  const handleSave = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Completa todos los campos")
      return
    }

    if (editingSeller) {
      setSellers(sellers.map((s) => (s.id === editingSeller.id ? { ...s, ...formData } : s)))
    } else {
      setSellers([
        ...sellers,
        {
          id: `seller${Date.now()}`,
          ...formData,
          joinDate: new Date().toISOString().split("T")[0],
          isActive: true,
        },
      ])
    }

    setShowModal(false)
  }

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de que deseas eliminar este vendedor?")) {
      setSellers(sellers.filter((s) => s.id !== id))
    }
  }

  const toggleSector = (sector: string) => {
    setFormData({
      ...formData,
      assignedSectors: formData.assignedSectors.includes(sector)
        ? formData.assignedSectors.filter((s) => s !== sector)
        : [...formData.assignedSectors, sector],
    })
  }

  return (
    <div className="min-h-screen pt-6 px-4 pb-24">
      {/* Encabezado */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Gestión de Vendedores</h1>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="glass p-3 rounded-full"
          >
            <X size={20} />
          </motion.button>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleOpenModal()}
          className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          Agregar Vendedor
        </motion.button>
      </motion.div>

      {/* Lista de vendedores */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
        {sellers.map((seller, index) => (
          <motion.div
            key={seller.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="glass p-4 rounded-2xl"
          >
            <div className="mb-3">
              <h3 className="font-semibold text-foreground">{seller.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">Desde: {seller.joinDate}</p>
            </div>

            <div className="space-y-2 mb-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail size={16} />
                <span>{seller.email}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone size={16} />
                <span>{seller.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin size={16} />
                <span className="text-xs">{seller.assignedSectors.join(", ")}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-white/20">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleOpenModal(seller)}
                className="flex-1 flex items-center justify-center gap-1 p-2 bg-white/30 hover:bg-white/50 rounded-lg"
              >
                <Edit2 size={16} />
                <span className="text-xs">Editar</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDelete(seller.id)}
                className="flex-1 flex items-center justify-center gap-1 p-2 bg-red-100/30 hover:bg-red-200/50 rounded-lg"
              >
                <Trash2 size={16} className="text-red-500" />
                <span className="text-xs text-red-500">Eliminar</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal */}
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
              className="w-full max-w-md glass rounded-t-3xl p-6 overflow-y-auto max-h-[85vh] space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">
                  {editingSeller ? "Editar Vendedor" : "Agregar Vendedor"}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-white/30 rounded-lg"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Nombre</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nombre del vendedor"
                  className="w-full glass px-4 py-2 rounded-lg outline-none text-foreground placeholder-muted-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Correo</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="vendedor@email.com"
                  className="w-full glass px-4 py-2 rounded-lg outline-none text-foreground placeholder-muted-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Teléfono</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+57 300 1234567"
                  className="w-full glass px-4 py-2 rounded-lg outline-none text-foreground placeholder-muted-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Sectores Asignados</label>
                <div className="space-y-2">
                  {allSectors.map((sector) => (
                    <motion.label
                      key={sector}
                      whileHover={{ scale: 1.02 }}
                      className="glass p-3 rounded-lg flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={formData.assignedSectors.includes(sector)}
                        onChange={() => toggleSector(sector)}
                        className="w-4 h-4 cursor-pointer"
                      />
                      <span className="font-semibold text-foreground flex-1">{sector}</span>
                    </motion.label>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-lg font-semibold"
              >
                {editingSeller ? "Actualizar Vendedor" : "Crear Vendedor"}
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
