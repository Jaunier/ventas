"use client"

import { motion } from "framer-motion"
import { MapPin, Calendar, Clock } from "lucide-react"
import type { DistributionRoute } from "@/lib/data"

interface DistributionRoutesProps {
  routes: DistributionRoute[]
  userSector?: string
}

export default function DistributionRoutes({ routes, userSector }: DistributionRoutesProps) {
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
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-4">
      <div>
        <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
          <Calendar size={20} className="text-primary" />
          Próximas Entregas
        </h3>
        <p className="text-sm text-muted-foreground">Mira cuándo nuestro distribuidor pasará por tu sector</p>
      </div>

      <div className="space-y-3">
        {routes.map((route, index) => {
          const isUserSector = userSector && route.sector.toLowerCase() === userSector.toLowerCase()

          return (
            <motion.div
              key={route.id}
              variants={item}
              className={`glass p-4 rounded-2xl border-2 transition-all ${
                isUserSector ? "border-primary bg-primary/10" : "border-transparent"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-foreground">{route.sector}</h4>
                  {isUserSector && (
                    <span className="text-xs px-2 py-1 rounded-full bg-primary text-primary-foreground font-semibold inline-block mt-1">
                      Tu Sector
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar size={16} />
                  <span>
                    {route.day}, {new Date(route.date).toLocaleDateString("es-CO")}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock size={16} />
                  <span>{route.time}</span>
                </div>

                <div className="flex items-start gap-2 text-muted-foreground">
                  <MapPin size={16} className="flex-shrink-0 mt-0.5" />
                  <span>{route.address}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-3 w-full py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg text-sm font-semibold transition-colors"
              >
                Programar Pedido
              </motion.button>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
