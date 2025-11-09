"use client"

import { motion } from "framer-motion"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { useState } from "react"
import { Calendar, ArrowLeft, ChevronDown, Download } from "lucide-react"
import { clientPayments } from "@/lib/data"

interface DashboardProps {
  onBack: () => void
}

const BEST_SELLERS_FULL = [
  { id: 1, name: "Leche Integral Orgánica", sales: 450, revenue: 2245.5 },
  { id: 3, name: "Yogur Griego", sales: 380, revenue: 2466.2 },
  { id: 5, name: "Leche Desnatada", sales: 290, revenue: 1157.1 },
  { id: 4, name: "Mantequilla Premium", sales: 210, revenue: 1887.9 },
  { id: 7, name: "Yogur Natural", sales: 185, revenue: 1108.15 },
  { id: 9, name: "Queso Fresco", sales: 156, revenue: 1404.0 },
]

const WORST_SELLERS_FULL = [
  { id: 2, name: "Queso Cheddar Artesanal", sales: 25, revenue: 324.75 },
  { id: 6, name: "Queso de Cabra", sales: 18, revenue: 269.82 },
  { id: 8, name: "Mantequilla con Sal", sales: 12, revenue: 95.88 },
  { id: 12, name: "Leche Descremada Premium", sales: 8, revenue: 47.92 },
]

const FAVORITES_FULL = [
  { id: 1, name: "Leche Integral Orgánica", likes: 342 },
  { id: 3, name: "Yogur Griego", likes: 218 },
  { id: 5, name: "Leche Desnatada", likes: 156 },
  { id: 4, name: "Mantequilla Premium", likes: 129 },
  { id: 7, name: "Yogur Natural", likes: 95 },
]

const TOP_SELLERS_DATA = [
  { id: "seller1", name: "Juan Pérez", sales: 12500 },
  { id: "seller2", name: "María García", sales: 9800 },
]

const TOP_CLIENTS_DATA = clientPayments.map((cp) => ({
  id: cp.clientId,
  name: cp.clientName,
  totalSpent: cp.totalDebt,
  sector: cp.sector,
}))

const SalesDashboard = ({ onBack }: DashboardProps) => {
  const [period, setPeriod] = useState<"day" | "week" | "month" | "year" | "total">("month")
  const [expandedBestSellers, setExpandedBestSellers] = useState(false)
  const [expandedWorstSellers, setExpandedWorstSellers] = useState(false)
  const [expandedFavorites, setExpandedFavorites] = useState(false)
  const [expandedTopSellers, setExpandedTopSellers] = useState(false)
  const [expandedTopClients, setExpandedTopClients] = useState(false)

  const salesData = {
    day: [{ date: "Hoy", ventas: 450, abonos: 300, pendiente: 150 }],
    week: [
      { date: "Lun", ventas: 1200, abonos: 800, pendiente: 400 },
      { date: "Mar", ventas: 1500, abonos: 1000, pendiente: 500 },
      { date: "Mié", ventas: 1300, abonos: 900, pendiente: 400 },
      { date: "Jue", ventas: 1100, abonos: 700, pendiente: 400 },
      { date: "Vie", ventas: 1600, abonos: 1200, pendiente: 400 },
    ],
    month: [
      { date: "Sem 1", ventas: 5400, abonos: 3600, pendiente: 1800 },
      { date: "Sem 2", ventas: 6200, abonos: 4200, pendiente: 2000 },
      { date: "Sem 3", ventas: 5900, abonos: 4100, pendiente: 1800 },
      { date: "Sem 4", ventas: 6500, abonos: 4500, pendiente: 2000 },
    ],
    year: [
      { date: "Ene", ventas: 25000, abonos: 17500, pendiente: 7500 },
      { date: "Feb", ventas: 27000, abonos: 18900, pendiente: 8100 },
      { date: "Mar", ventas: 28500, abonos: 19950, pendiente: 8550 },
      { date: "Abr", ventas: 26000, abonos: 18200, pendiente: 7800 },
      { date: "May", ventas: 29000, abonos: 20300, pendiente: 8700 },
      { date: "Jun", ventas: 31000, abonos: 21700, pendiente: 9300 },
    ],
    total: [{ date: "Todo", ventas: 172500, abonos: 120750, pendiente: 51750 }],
  }

  const paymentMethods = [
    { name: "Efectivo", value: 45000, color: "#FFB347" },
    { name: "Nequi", value: 38250, color: "#87CEEB" },
    { name: "Davivienda", value: 37500, color: "#98D8C8" },
  ]

  const currentData = salesData[period]
  const totalSales = currentData.reduce((sum, item) => sum + item.ventas, 0)
  const totalPayments = currentData.reduce((sum, item) => sum + item.abonos, 0)
  const totalPending = currentData.reduce((sum, item) => sum + item.pendiente, 0)

  const displayedBestSellers = expandedBestSellers ? BEST_SELLERS_FULL : BEST_SELLERS_FULL.slice(0, 5)
  const displayedWorstSellers = expandedWorstSellers ? WORST_SELLERS_FULL : WORST_SELLERS_FULL.slice(0, 5)
  const displayedFavorites = expandedFavorites ? FAVORITES_FULL : FAVORITES_FULL.slice(0, 5)
  const displayedTopSellers = expandedTopSellers ? TOP_SELLERS_DATA : TOP_SELLERS_DATA.slice(0, 5)
  const displayedTopClients = expandedTopClients ? TOP_CLIENTS_DATA : TOP_CLIENTS_DATA.slice(0, 5)

  const StatCard = ({ label, value, color, icon }: { label: string; value: string; color: string; icon: string }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-2xl">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground font-semibold">{label}</p>
          <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </motion.div>
  )

  const handleDownloadExcel = () => {
    const data = displayedBestSellers.map((product) => ({
      Producto: product.name,
      Ventas: product.sales,
      Ingresos: `$${product.revenue.toFixed(2)}`,
      Período:
        period === "day"
          ? "Hoy"
          : period === "week"
            ? "Semana"
            : period === "month"
              ? "Mes"
              : period === "year"
                ? "Año"
                : "Total",
    }))

    // Create CSV content
    const headers = Object.keys(data[0] || {})
    const csvContent = [
      headers.join(","),
      ...data.map((row) => headers.map((header) => `"${row[header as keyof typeof row]}"`).join(",")),
    ].join("\n")

    // Download as text file (Excel-compatible CSV)
    const element = document.createElement("a")
    element.setAttribute("href", `data:text/csv;charset=utf-8,${encodeURIComponent(csvContent)}`)
    element.setAttribute(
      "download",
      `metricas-ventas-${new Date().toLocaleDateString("es-CO").replace(/\//g, "-")}.csv`,
    )
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="min-h-screen pt-6 px-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="glass p-3 rounded-full"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <span className="text-3xl">📊</span>
          Panel de Métricas
        </h1>
      </motion.div>

      {/* Period Selector con botón Excel */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex gap-2 mb-6 flex-wrap items-center justify-between"
      >
        <div className="flex gap-2 flex-wrap">
          {["day", "week", "month", "year", "total"].map((p) => (
            <motion.button
              key={p}
              onClick={() => setPeriod(p as typeof period)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                period === p
                  ? "glass bg-primary/30 text-primary border border-primary/50"
                  : "glass text-muted-foreground"
              }`}
            >
              <Calendar size={16} />
              {p === "day" && "Hoy"}
              {p === "week" && "Semana"}
              {p === "month" && "Mes"}
              {p === "year" && "Año"}
              {p === "total" && "Total"}
            </motion.button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDownloadExcel}
          className="glass px-4 py-2 rounded-lg font-semibold text-primary border border-primary/50 hover:bg-primary/10 transition-all flex items-center gap-2"
        >
          <Download size={16} />
          <span className="text-sm">Excel</span>
        </motion.button>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
      >
        <StatCard label="Total Ventas" value={`$${totalSales.toLocaleString()}`} color="text-primary" icon="💰" />
        <StatCard label="Total Abonos" value={`$${totalPayments.toLocaleString()}`} color="text-green-500" icon="✅" />
        <StatCard
          label="Pendiente por Cobrar"
          value={`$${totalPending.toLocaleString()}`}
          color="text-orange-500"
          icon="⏳"
        />
      </motion.div>

      {/* Charts */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-2xl mb-6">
        <h3 className="font-bold text-foreground mb-4">Ventas, Abonos y Pendientes</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={currentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "none", borderRadius: "8px" }} />
            <Legend />
            <Bar dataKey="ventas" fill="#FFB347" radius={[8, 8, 0, 0]} />
            <Bar dataKey="abonos" fill="#87CEEB" radius={[8, 8, 0, 0]} />
            <Bar dataKey="pendiente" fill="#FFB6C1" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Trends Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-2xl mb-6">
        <h3 className="font-bold text-foreground mb-4">Tendencia de Ventas</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={currentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip contentStyle={{ backgroundColor: "rgba(0,0,0,0.8)", border: "none", borderRadius: "8px" }} />
            <Legend />
            <Line type="monotone" dataKey="ventas" stroke="#FFB347" strokeWidth={2} />
            <Line type="monotone" dataKey="abonos" stroke="#87CEEB" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Productos Más Vendidos */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-2xl mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-foreground">🔥 Productos Más Vendidos</h3>
          {BEST_SELLERS_FULL.length > 5 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setExpandedBestSellers(!expandedBestSellers)}
              className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
            >
              <ChevronDown size={16} className={`transition-transform ${expandedBestSellers ? "rotate-180" : ""}`} />
              {expandedBestSellers ? "Ver menos" : "Ver más"}
            </motion.button>
          )}
        </div>
        <div className="space-y-2">
          {displayedBestSellers.map((product, idx) => (
            <div key={product.id} className="flex items-center justify-between p-2 bg-white/20 rounded-lg">
              <div className="flex items-center gap-2 flex-1">
                <span className="font-bold text-orange-500">#{idx + 1}</span>
                <span className="font-semibold text-foreground text-sm">{product.name}</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">{product.sales}</p>
                <p className="text-xs text-muted-foreground">${product.revenue.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Productos Menos Vendidos */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-2xl mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-foreground">📉 Productos Menos Vendidos</h3>
          {WORST_SELLERS_FULL.length > 5 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setExpandedWorstSellers(!expandedWorstSellers)}
              className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
            >
              <ChevronDown size={16} className={`transition-transform ${expandedWorstSellers ? "rotate-180" : ""}`} />
              {expandedWorstSellers ? "Ver menos" : "Ver más"}
            </motion.button>
          )}
        </div>
        <div className="space-y-2">
          {displayedWorstSellers.map((product) => (
            <div key={product.id} className="flex items-center justify-between p-2 bg-white/20 rounded-lg">
              <span className="font-semibold text-foreground text-sm">{product.name}</span>
              <div className="text-right">
                <p className="font-bold text-foreground">{product.sales}</p>
                <p className="text-xs text-muted-foreground">${product.revenue.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Productos Favoritos */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-2xl mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-foreground">❤️ Productos Más Seleccionados por Corazón</h3>
          {FAVORITES_FULL.length > 5 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setExpandedFavorites(!expandedFavorites)}
              className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
            >
              <ChevronDown size={16} className={`transition-transform ${expandedFavorites ? "rotate-180" : ""}`} />
              {expandedFavorites ? "Ver menos" : "Ver más"}
            </motion.button>
          )}
        </div>
        <div className="space-y-2">
          {displayedFavorites.map((product, idx) => (
            <div key={product.id} className="flex items-center justify-between p-2 bg-white/20 rounded-lg">
              <div className="flex items-center gap-2 flex-1">
                <span className="font-bold text-pink-500">#{idx + 1}</span>
                <span className="font-semibold text-foreground text-sm">{product.name}</span>
              </div>
              <span className="font-bold text-pink-500">{product.likes} ❤️</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-2xl mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-foreground">👥 Top Vendedores</h3>
          {TOP_SELLERS_DATA.length > 5 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setExpandedTopSellers(!expandedTopSellers)}
              className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
            >
              <ChevronDown size={16} className={`transition-transform ${expandedTopSellers ? "rotate-180" : ""}`} />
              {expandedTopSellers ? "Ver menos" : "Ver más"}
            </motion.button>
          )}
        </div>
        <div className="space-y-2">
          {displayedTopSellers.map((seller, idx) => (
            <div key={seller.id} className="flex items-center justify-between p-2 bg-white/20 rounded-lg">
              <div className="flex items-center gap-2 flex-1">
                <span className="font-bold text-blue-500">#{idx + 1}</span>
                <span className="font-semibold text-foreground text-sm">{seller.name}</span>
              </div>
              <p className="font-bold text-foreground">${seller.sales.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 rounded-2xl mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-foreground">🏆 Top Clientes</h3>
          {TOP_CLIENTS_DATA.length > 5 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setExpandedTopClients(!expandedTopClients)}
              className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
            >
              <ChevronDown size={16} className={`transition-transform ${expandedTopClients ? "rotate-180" : ""}`} />
              {expandedTopClients ? "Ver menos" : "Ver más"}
            </motion.button>
          )}
        </div>
        <div className="space-y-2">
          {displayedTopClients.map((client, idx) => (
            <div key={client.id} className="flex items-center justify-between p-2 bg-white/20 rounded-lg">
              <div className="flex items-center gap-2 flex-1">
                <span className="font-bold text-purple-500">#{idx + 1}</span>
                <div>
                  <span className="font-semibold text-foreground text-sm block">{client.name}</span>
                  <span className="text-xs text-muted-foreground">{client.sector}</span>
                </div>
              </div>
              <p className="font-bold text-foreground">${client.totalSpent.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Payment Methods */}
      {period === "total" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-4 rounded-2xl mb-6"
        >
          <h3 className="font-bold text-foreground mb-4">Métodos de Pago</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={paymentMethods}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {paymentMethods.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `$${value}`} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-2">
            {paymentMethods.map((method) => (
              <div key={method.name} className="flex items-center justify-between p-2 bg-white/20 rounded-lg">
                <span className="font-semibold text-foreground flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: method.color }} />
                  {method.name}
                </span>
                <span className="font-bold text-foreground">${method.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default SalesDashboard
