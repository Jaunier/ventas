"use client"

import { motion } from "framer-motion"
import { ShoppingBag, Calendar } from "lucide-react"
import type { Order } from "@/lib/data"

interface OrderHistoryProps {
  orders: Order[]
}

export default function OrderHistory({ orders }: OrderHistoryProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-3">
      <div className="flex items-center gap-2 mb-4">
        <ShoppingBag size={20} className="text-primary" />
        <span className="font-semibold text-foreground">Mis Pedidos</span>
      </div>

      {orders.length === 0 ? (
        <motion.div variants={item} className="glass p-6 rounded-2xl text-center text-muted-foreground">
          <p>No tienes pedidos aún</p>
        </motion.div>
      ) : (
        orders.map((order) => (
          <motion.div key={order.id} variants={item} className="glass p-4 rounded-2xl">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold text-foreground">{order.id}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                  <Calendar size={14} />
                  <span>{new Date(order.orderDate).toLocaleDateString("es-CO")}</span>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  order.status === "completed"
                    ? "bg-green-100/30 text-green-700"
                    : order.status === "partial"
                      ? "bg-yellow-100/30 text-yellow-700"
                      : "bg-orange-100/30 text-orange-700"
                }`}
              >
                {order.status === "completed" ? "Pagado" : order.status === "partial" ? "Parcial" : "Pendiente"}
              </span>
            </div>

            {/* Items del pedido */}
            <div className="space-y-1 mb-3 pb-3 border-b border-white/20">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.quantity}x {item.productName}
                  </span>
                  <span className="text-foreground font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Detalles de pago */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="text-foreground font-semibold">${order.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-green-600">Pagado</span>
                <span className="text-green-600 font-semibold">${order.paidAmount.toFixed(2)}</span>
              </div>
              {order.pendingAmount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-orange-600">Pendiente</span>
                  <span className="text-orange-600 font-semibold">${order.pendingAmount.toFixed(2)}</span>
                </div>
              )}
            </div>

            {/* Fechas de pago */}
            {order.paymentDates.length > 0 && (
              <div className="mt-3 pt-3 border-t border-white/20">
                <p className="text-xs font-semibold text-foreground mb-2">Abonos</p>
                {order.paymentDates.map((payment, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-muted-foreground">
                    <span>{new Date(payment.date).toLocaleDateString("es-CO")}</span>
                    <span className="text-green-600 font-semibold">${payment.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ))
      )}
    </motion.div>
  )
}
