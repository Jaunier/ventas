"use client"

import type React from "react"

import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Upload, Edit2, Eye, EyeOff, Trash2, Plus, X, Calendar } from "lucide-react"
import { useState } from "react"
import { categories } from "@/lib/data"
import AdminAuthScreen from "@/components/admin-auth-screen"
import ClientPaymentsManager from "@/components/client-payments-manager"
import SellersManager from "@/components/sellers-manager"
import PromotionsManager from "@/components/promotions-manager"
import SectorManager from "@/components/sectors-manager"
import SalesDashboard from "@/components/sales-dashboard"

interface AdminScreenProps {
  onBack: () => void
}

interface AdminProduct {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  visible: boolean
  expirationDate?: string
  promotion?: string
}

interface AdminCategory {
  id: string
  name: string
  description: string
  icon: string
  image?: string
}

interface DeliveryScheduleForm {
  id: string
  sector: string
  date: string
  time: string
  latitude: number
  longitude: number
}

export default function AdminScreen({ onBack }: AdminScreenProps) {
  const [products, setProducts] = useState<AdminProduct[]>([
    {
      id: 1,
      name: "Leche Integral Orgánica",
      description: "Leche cremosa y completa de vacas alimentadas con pasto",
      price: 4.99,
      image: "/glass-of-fresh-milk.png",
      category: "milk",
      stock: 50,
      visible: true,
      expirationDate: "2024-11-08",
      promotion: "PROMO001",
    },
    {
      id: 2,
      name: "Queso Cheddar Artesanal",
      description: "Queso envejecido 12 meses con sabor rico y complejo",
      price: 12.99,
      image: "/aged-cheddar-cheese-block.jpg",
      category: "cheese",
      stock: 25,
      visible: true,
    },
    {
      id: 3,
      name: "Yogur Griego",
      description: "Yogur espeso, cremoso y repleto de proteína",
      price: 6.49,
      image: "/bowl-of-greek-yogurt.jpg",
      category: "yogurt",
      stock: 40,
      visible: true,
      expirationDate: "2024-11-05",
      promotion: "PROMO002",
    },
    {
      id: 4,
      name: "Mantequilla Premium",
      description: "Mantequilla pura y dorada con sabor excepcional",
      price: 8.99,
      image: "/fresh-creamy-butter-block.jpg",
      category: "butter",
      stock: 30,
      visible: true,
    },
  ])

  const [adminCategories, setAdminCategories] = useState<AdminCategory[]>(categories)
  const [deliverySchedules, setDeliverySchedules] = useState<DeliveryScheduleForm[]>([
    {
      id: "DEL001",
      sector: "Centro",
      date: "2024-11-04",
      time: "08:00 - 10:00",
      latitude: 4.711,
      longitude: -74.0721,
    },
    {
      id: "DEL002",
      sector: "Sur",
      date: "2024-11-05",
      time: "10:00 - 12:00",
      latitude: 4.6297,
      longitude: -74.0891,
    },
  ])

  const [showModal, setShowModal] = useState(false)
  const [showCategoryModal, setShowCategoryModal] = useState(false)
  const [showDeliveryModal, setShowDeliveryModal] = useState(false)
  const [activeTab, setActiveTab] = useState<"products" | "categories" | "deliveries">("products")
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null)
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null)
  const [editingDelivery, setEditingDelivery] = useState<DeliveryScheduleForm | null>(null)

  const [formData, setFormData] = useState<AdminProduct>({
    id: 0,
    name: "",
    description: "",
    price: 0,
    image: "",
    category: "",
    stock: 0,
    visible: true,
    expirationDate: "",
    promotion: "",
  })

  const [categoryFormData, setCategoryFormData] = useState<AdminCategory>({
    id: "",
    name: "",
    description: "",
    icon: "",
    image: "",
  })

  const [deliveryFormData, setDeliveryFormData] = useState<DeliveryScheduleForm>({
    id: "",
    sector: "",
    date: "",
    time: "",
    latitude: 0,
    longitude: 0,
  })

  const [showAuthModal, setShowAuthModal] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showPaymentManager, setShowPaymentManager] = useState(false)
  const [showSellersManager, setShowSellersManager] = useState(false)
  const [showPromotionsManager, setShowPromotionsManager] = useState(false)
  const [showSectorsManager, setShowSectorsManager] = useState(false)
  const [showSalesDashboard, setShowSalesDashboard] = useState(false)

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string
        setFormData({ ...formData, image: imageUrl })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleCategoryImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string
        setCategoryFormData({ ...categoryFormData, image: imageUrl })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddProduct = () => {
    setEditingProduct(null)
    setFormData({
      id: Date.now(),
      name: "",
      description: "",
      price: 0,
      image: "",
      category: "",
      stock: 0,
      visible: true,
      expirationDate: "",
      promotion: "",
    })
    setShowModal(true)
  }

  const handleEditProduct = (product: AdminProduct) => {
    setEditingProduct(product)
    setFormData(product)
    setShowModal(true)
  }

  const handleSaveProduct = () => {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === formData.id ? formData : p)))
    } else {
      setProducts([...products, formData])
    }
    setShowModal(false)
  }

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const handleToggleVisibility = (id: number) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, visible: !p.visible } : p)))
  }

  const handleAddCategory = () => {
    setEditingCategory(null)
    setCategoryFormData({
      id: "",
      name: "",
      description: "",
      icon: "",
      image: "",
    })
    setShowCategoryModal(true)
  }

  const handleEditCategory = (category: AdminCategory) => {
    setEditingCategory(category)
    setCategoryFormData(category)
    setShowCategoryModal(true)
  }

  const handleSaveCategory = () => {
    if (editingCategory) {
      setAdminCategories(adminCategories.map((c) => (c.id === categoryFormData.id ? categoryFormData : c)))
    } else {
      setAdminCategories([...adminCategories, categoryFormData])
    }
    setShowCategoryModal(false)
  }

  const handleDeleteCategory = (id: string) => {
    setAdminCategories(adminCategories.filter((c) => c.id !== id))
  }

  const handleAddDelivery = () => {
    setEditingDelivery(null)
    setDeliveryFormData({
      id: `DEL${Date.now()}`,
      sector: "",
      date: "",
      time: "",
      latitude: 0,
      longitude: 0,
    })
    setShowDeliveryModal(true)
  }

  const handleEditDelivery = (delivery: DeliveryScheduleForm) => {
    setEditingDelivery(delivery)
    setDeliveryFormData(delivery)
    setShowDeliveryModal(true)
  }

  const handleSaveDelivery = () => {
    if (editingDelivery) {
      setDeliverySchedules(deliverySchedules.map((d) => (d.id === deliveryFormData.id ? deliveryFormData : d)))
    } else {
      setDeliverySchedules([...deliverySchedules, deliveryFormData])
    }
    setShowDeliveryModal(false)
  }

  const handleDeleteDelivery = (id: string) => {
    setDeliverySchedules(deliverySchedules.filter((d) => d.id !== id))
  }

  const getCurrentDate = () => {
    const today = new Date()
    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, "0")
    const day = String(today.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  const productsExpiringInMonth = products.filter((product) => {
    if (!product.expirationDate) return false
    const currentDate = getCurrentDate()
    const expirationDate = new Date(product.expirationDate)
    const currentDateObj = new Date(currentDate)
    currentDateObj.setMonth(currentDateObj.getMonth() + 1)
    return expirationDate <= currentDateObj
  })

  if (
    !isAuthenticated &&
    !showPaymentManager &&
    !showSellersManager &&
    !showPromotionsManager &&
    !showSectorsManager &&
    !showSalesDashboard
  ) {
    return <AdminAuthScreen onBack={onBack} onAuthSuccess={() => setIsAuthenticated(true)} />
  }

  if (showPromotionsManager) {
    return (
      <div className="min-h-screen pt-6 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowPromotionsManager(false)}
            className="glass p-3 rounded-full"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="text-2xl font-bold text-foreground">Gestión de Promociones</h1>
        </motion.div>
        <PromotionsManager />
      </div>
    )
  }

  if (showSectorsManager) {
    return (
      <div className="min-h-screen pt-6 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSectorsManager(false)}
            className="glass p-3 rounded-full"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="text-2xl font-bold text-foreground">Gestión de Sectores</h1>
        </motion.div>
        <SectorManager onBack={() => setShowSectorsManager(false)} />
      </div>
    )
  }

  if (showSalesDashboard) {
    return <SalesDashboard onBack={() => setShowSalesDashboard(false)} />
  }

  if (showPaymentManager) {
    return (
      <div className="min-h-screen pt-6 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowPaymentManager(false)}
            className="glass p-3 rounded-full"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="text-2xl font-bold text-foreground">Gestión de Pagos</h1>
        </motion.div>
        <ClientPaymentsManager onBack={() => setShowPaymentManager(false)} />
      </div>
    )
  }

  if (showSellersManager) {
    return (
      <div className="min-h-screen pt-6 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSellersManager(false)}
            className="glass p-3 rounded-full"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="text-2xl font-bold text-foreground">Gestión de Vendedores</h1>
        </motion.div>
        <SellersManager onBack={() => setShowSellersManager(false)} />
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-6 px-4">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsAuthenticated(false)
              onBack()
            }}
            className="glass p-3 rounded-full"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="text-2xl font-bold text-foreground">Panel Principal</h1>
        </div>
      </motion.div>

      {/* Botones de acceso rápido */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 gap-3 mb-6"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowPaymentManager(true)}
          className="glass p-4 rounded-2xl text-center"
        >
          <div className="text-3xl mb-2">💳</div>
          <p className="font-semibold text-foreground text-sm">Gestión de Pagos</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowSellersManager(true)}
          className="glass p-4 rounded-2xl text-center"
        >
          <div className="text-3xl mb-2">👥</div>
          <p className="font-semibold text-foreground text-sm">Vendedores</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab("products")}
          className="glass p-4 rounded-2xl text-center"
        >
          <div className="text-3xl mb-2">📦</div>
          <p className="font-semibold text-foreground text-sm">Productos</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab("categories")}
          className="glass p-4 rounded-2xl text-center"
        >
          <div className="text-3xl mb-2">📂</div>
          <p className="font-semibold text-foreground text-sm">Categorías</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowPromotionsManager(true)}
          className="glass p-4 rounded-2xl text-center"
        >
          <div className="text-3xl mb-2">🎯</div>
          <p className="font-semibold text-foreground text-sm">Promociones</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowSectorsManager(true)}
          className="glass p-4 rounded-2xl text-center"
        >
          <div className="text-3xl mb-2">🗺️</div>
          <p className="font-semibold text-foreground text-sm">Sectores</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowSalesDashboard(true)}
          className="glass p-4 rounded-2xl text-center"
        >
          <div className="text-3xl mb-2">📊</div>
          <p className="font-semibold text-foreground text-sm">Métricas</p>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveTab("deliveries")}
          className="glass p-4 rounded-2xl text-center"
        >
          <div className="text-3xl mb-2">🚚</div>
          <p className="font-semibold text-foreground text-sm">Rutas</p>
        </motion.button>
      </motion.div>

      {/* Tab Navigation */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2 mb-6">
        {[
          { id: "products" as const, label: "Productos" },
          { id: "categories" as const, label: "Categorías" },
          { id: "deliveries" as const, label: "Entregas" },
        ].map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl font-semibold transition-all ${
              activeTab === tab.id
                ? "glass bg-white/50 text-primary"
                : "glass text-muted-foreground hover:text-foreground"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tab.label}
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">
        {activeTab === "products" && (
          <motion.div
            key="products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddProduct}
              className="w-full mb-6 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
            >
              <Plus size={20} />
              Agregar Nuevo Producto
            </motion.button>

            {/* Filtro de productos a vencer */}
            {productsExpiringInMonth.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-4 rounded-2xl bg-yellow-500/20 border border-yellow-500/30 mb-6"
              >
                <p className="text-sm font-semibold text-yellow-700">
                  ⚠️ {productsExpiringInMonth.length} producto(s) próximo(s) a vencer en 30 días
                </p>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3 mb-8"
            >
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  layout
                  className="glass p-4 rounded-2xl"
                >
                  <div className="flex gap-3 mb-3">
                    {product.image && (
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-white/30">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
                      <p className="text-xs text-muted-foreground truncate">{product.description}</p>
                      <div className="flex gap-2 mt-1 text-xs">
                        <span className="text-primary font-bold">${product.price}</span>
                        <span className="text-muted-foreground">Stock: {product.stock}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-white/20">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleToggleVisibility(product.id)}
                      className="flex-1 flex items-center justify-center gap-1 p-2 bg-white/30 hover:bg-white/50 rounded-lg transition-colors"
                    >
                      {product.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                      <span className="text-xs">{product.visible ? "Mostrar" : "Ocultar"}</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEditProduct(product)}
                      className="flex-1 flex items-center justify-center gap-1 p-2 bg-white/30 hover:bg-white/50 rounded-lg transition-colors"
                    >
                      <Edit2 size={16} />
                      <span className="text-xs">Editar</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDeleteProduct(product.id)}
                      className="flex-1 flex items-center justify-center gap-1 p-2 bg-red-100/30 hover:bg-red-200/50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} className="text-red-500" />
                      <span className="text-xs text-red-500">Eliminar</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {activeTab === "categories" && (
          <motion.div
            key="categories"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddCategory}
              className="w-full mb-6 bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
            >
              <Plus size={20} />
              Agregar Nueva Categoría
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3 mb-8"
            >
              {adminCategories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  layout
                  className="glass p-4 rounded-2xl"
                >
                  <div className="flex gap-3 mb-3">
                    {category.image ? (
                      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-white/30">
                        <img
                          src={category.image || "/placeholder.svg"}
                          alt={category.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="text-3xl flex-shrink-0">{category.icon}</div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{category.name}</h3>
                      <p className="text-xs text-muted-foreground">{category.description}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-white/20">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEditCategory(category)}
                      className="flex-1 flex items-center justify-center gap-1 p-2 bg-white/30 hover:bg-white/50 rounded-lg transition-colors"
                    >
                      <Edit2 size={16} />
                      <span className="text-xs">Editar</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDeleteCategory(category.id)}
                      className="flex-1 flex items-center justify-center gap-1 p-2 bg-red-100/30 hover:bg-red-200/50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} className="text-red-500" />
                      <span className="text-xs text-red-500">Eliminar</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {activeTab === "deliveries" && (
          <motion.div
            key="deliveries"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAddDelivery}
              className="w-full mb-6 bg-gradient-to-r from-blue-500 to-blue-500/80 text-blue-100 py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all"
            >
              <Plus size={20} />
              Agregar Entrega
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-3 mb-8"
            >
              {deliverySchedules.map((delivery, index) => (
                <motion.div
                  key={delivery.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  layout
                  className="glass p-4 rounded-2xl"
                >
                  <div className="flex gap-3 mb-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Calendar size={20} className="text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{delivery.sector}</h3>
                      <p className="text-sm text-muted-foreground">
                        {delivery.date} - {delivery.time}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        GPS: {delivery.latitude.toFixed(4)}, {delivery.longitude.toFixed(4)}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-white/20">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEditDelivery(delivery)}
                      className="flex-1 flex items-center justify-center gap-1 p-2 bg-white/30 hover:bg-white/50 rounded-lg transition-colors"
                    >
                      <Edit2 size={16} />
                      <span className="text-xs">Editar</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDeleteDelivery(delivery.id)}
                      className="flex-1 flex items-center justify-center gap-1 p-2 bg-red-100/30 hover:bg-red-200/50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} className="text-red-500" />
                      <span className="text-xs text-red-500">Eliminar</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL PRODUCTO CON CARGA DE IMAGEN */}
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
              className="w-full max-w-md glass rounded-t-3xl p-6 overflow-y-auto max-h-[85vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">
                  {editingProduct ? "Editar Producto" : "Agregar Nuevo Producto"}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-white/30 rounded-lg transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="space-y-4">
                {formData.image && (
                  <div className="w-full h-40 rounded-xl overflow-hidden bg-white/30">
                    <img
                      src={formData.image || "/placeholder.svg"}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Imagen del Producto</label>
                  <label className="glass px-4 py-3 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-colors">
                    <Upload size={18} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-foreground font-semibold flex-1">
                      {formData.image ? "Cambiar imagen" : "Cargar imagen"}
                    </span>
                    <input type="file" accept="image/*" onChange={handleProductImageUpload} className="hidden" />
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Nombre del Producto</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nombre del producto"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Descripción</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Descripción del producto"
                    rows={3}
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Precio</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number.parseFloat(e.target.value) })}
                    placeholder="0.00"
                    step="0.01"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Categoría</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full glass px-4 py-2 rounded-lg text-foreground outline-none"
                  >
                    <option value="">Selecciona una categoría</option>
                    {adminCategories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: Number.parseInt(e.target.value) })}
                    placeholder="0"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Fecha de Vencimiento</label>
                  <input
                    type="date"
                    value={formData.expirationDate}
                    onChange={(e) => setFormData({ ...formData, expirationDate: e.target.value })}
                    className="w-full glass px-4 py-2 rounded-lg text-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Promoción</label>
                  <input
                    type="text"
                    value={formData.promotion}
                    onChange={(e) => setFormData({ ...formData, promotion: e.target.value })}
                    placeholder="PROMO001"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveProduct}
                  className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-2xl font-semibold hover:shadow-lg transition-all mt-6"
                >
                  {editingProduct ? "Actualizar Producto" : "Crear Producto"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL CATEGORÍA CON CARGA DE IMAGEN */}
      <AnimatePresence>
        {showCategoryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-end z-50"
            onClick={() => setShowCategoryModal(false)}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md glass rounded-t-3xl p-6 overflow-y-auto max-h-[85vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">
                  {editingCategory ? "Editar Categoría" : "Agregar Nueva Categoría"}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowCategoryModal(false)}
                  className="p-2 hover:bg-white/30 rounded-lg transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="space-y-4">
                {categoryFormData.image && (
                  <div className="w-full h-40 rounded-xl overflow-hidden bg-white/30">
                    <img
                      src={categoryFormData.image || "/placeholder.svg"}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Imagen de Categoría</label>
                  <label className="glass px-4 py-3 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-white/20 transition-colors">
                    <Upload size={18} className="text-muted-foreground flex-shrink-0" />
                    <span className="text-foreground font-semibold flex-1">
                      {categoryFormData.image ? "Cambiar imagen" : "Cargar imagen"}
                    </span>
                    <input type="file" accept="image/*" onChange={handleCategoryImageUpload} className="hidden" />
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Nombre de la Categoría</label>
                  <input
                    type="text"
                    value={categoryFormData.name}
                    onChange={(e) => setCategoryFormData({ ...categoryFormData, name: e.target.value })}
                    placeholder="Nombre de la categoría"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Descripción</label>
                  <textarea
                    value={categoryFormData.description}
                    onChange={(e) => setCategoryFormData({ ...categoryFormData, description: e.target.value })}
                    placeholder="Descripción de la categoría"
                    rows={2}
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Icono (Emoji)</label>
                  <input
                    type="text"
                    value={categoryFormData.icon}
                    onChange={(e) => setCategoryFormData({ ...categoryFormData, icon: e.target.value })}
                    placeholder="🥛"
                    maxLength={2}
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none text-center text-2xl"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveCategory}
                  className="w-full bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground py-3 rounded-2xl font-semibold hover:shadow-lg transition-all mt-6"
                >
                  {editingCategory ? "Actualizar Categoría" : "Crear Categoría"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL ENTREGA */}
      <AnimatePresence>
        {showDeliveryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-end z-50"
            onClick={() => setShowDeliveryModal(false)}
          >
            <motion.div
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              exit={{ y: 100 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md glass rounded-t-3xl p-6 overflow-y-auto max-h-[85vh]"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">
                  {editingDelivery ? "Editar Entrega" : "Agregar Entrega"}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowDeliveryModal(false)}
                  className="p-2 hover:bg-white/30 rounded-lg transition-colors"
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Sector</label>
                  <select
                    value={deliveryFormData.sector}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, sector: e.target.value })}
                    className="w-full glass px-4 py-2 rounded-lg text-foreground outline-none"
                  >
                    <option value="">Seleccionar sector...</option>
                    {["Centro", "Sur", "Norte", "Este", "Oeste"].map((sector) => (
                      <option key={sector} value={sector}>
                        {sector}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Fecha</label>
                  <input
                    type="date"
                    value={deliveryFormData.date}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, date: e.target.value })}
                    className="w-full glass px-4 py-2 rounded-lg text-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Hora</label>
                  <input
                    type="text"
                    value={deliveryFormData.time}
                    onChange={(e) => setDeliveryFormData({ ...deliveryFormData, time: e.target.value })}
                    placeholder="08:00 - 10:00"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Latitud</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={deliveryFormData.latitude}
                    onChange={(e) =>
                      setDeliveryFormData({ ...deliveryFormData, latitude: Number.parseFloat(e.target.value) })
                    }
                    placeholder="4.7110"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Longitud</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={deliveryFormData.longitude}
                    onChange={(e) =>
                      setDeliveryFormData({ ...deliveryFormData, longitude: Number.parseFloat(e.target.value) })
                    }
                    placeholder="-74.0721"
                    className="w-full glass px-4 py-2 rounded-lg text-foreground placeholder-muted-foreground outline-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveDelivery}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-500/80 text-blue-100 py-3 rounded-2xl font-semibold hover:shadow-lg transition-all mt-6"
                >
                  {editingDelivery ? "Actualizar Entrega" : "Crear Entrega"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
