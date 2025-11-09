"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, MapPin, Clock, Bell, Check } from "lucide-react"
import { useState } from "react"
import { deliverySchedules } from "@/lib/data"

interface DeliveryCalendarProps {
  onSelectDelivery?: (delivery: any) => void
  userSector?: string
}

export default function DeliveryCalendar({ onSelectDelivery, userSector }: DeliveryCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 10, 1))
  const [notifiedDeliveries, setNotifiedDeliveries] = useState<string[]>([])

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i)

  const monthName = currentDate.toLocaleString("es-ES", { month: "long", year: "numeric" })

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const getDeliveriesForDay = (day: number) => {
    const dateStr = `2024-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return deliverySchedules.filter((d) => d.date === dateStr && (!userSector || d.sector === userSector))
  }

  const toggleNotification = (deliveryId: string) => {
    setNotifiedDeliveries((prev) =>
      prev.includes(deliveryId) ? prev.filter((id) => id !== deliveryId) : [...prev, deliveryId],
    )
  }

  return (
    <div className="space-y-4 pb-24">
      {/* Header del Calendario */}
      <div className="glass p-4 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevMonth}
            className="p-2 hover:bg-white/30 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} />
          </motion.button>
          <h3 className="text-lg font-semibold text-foreground capitalize">{monthName}</h3>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNextMonth}
            className="p-2 hover:bg-white/30 rounded-lg transition-colors"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>

        {/* Días de la semana */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sab"].map((day) => (
            <div key={day} className="text-center text-xs font-semibold text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Días del calendario */}
        <div className="grid grid-cols-7 gap-1">
          {emptyDays.map((_, i) => (
            <div key={`empty-${i}`} className="p-2" />
          ))}
          {days.map((day) => {
            const deliveries = getDeliveriesForDay(day)
            const isDeliveryDay = deliveries.length > 0

            return (
              <motion.button
                key={day}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (isDeliveryDay && onSelectDelivery) {
                    onSelectDelivery(deliveries[0])
                  }
                }}
                className={`p-2 rounded-lg text-sm font-semibold transition-all ${
                  isDeliveryDay
                    ? "bg-gradient-to-br from-primary/50 to-primary/30 text-primary border-2 border-primary/50"
                    : "text-foreground hover:bg-white/20"
                }`}
              >
                {day}
                {isDeliveryDay && <div className="text-xs mt-1">📦</div>}
              </motion.button>
            )
          })}
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-foreground px-2">
          Próximas entregas{userSector && ` en ${userSector}`}
        </h4>
        <AnimatePresence>
          {deliverySchedules
            .filter((d) => !userSector || d.sector === userSector)
            .slice(0, 3)
            .map((delivery, index) => (
              <motion.div
                key={delivery.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className="glass p-4 rounded-2xl"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-semibold text-foreground">{delivery.sector}</h5>
                    <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                      <Clock size={14} />
                      <span>{delivery.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{delivery.date}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleNotification(delivery.id)}
                    className={`p-2 rounded-lg transition-all flex-shrink-0 ${
                      notifiedDeliveries.includes(delivery.id)
                        ? "bg-primary/30 text-primary"
                        : "bg-white/20 text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {notifiedDeliveries.includes(delivery.id) ? <Check size={18} /> : <Bell size={18} />}
                  </motion.button>
                </div>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
