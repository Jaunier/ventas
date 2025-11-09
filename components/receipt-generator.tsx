"use client"

import { motion } from "framer-motion"
import { Download, Copy, Check, MessageCircle } from "lucide-react"
import { useState } from "react"

interface ReceiptItem {
  id: number
  name: string
  quantity: number
  price: number
  total: number
  expirationDate?: string
}

interface ReceiptGeneratorProps {
  items: ReceiptItem[]
  subtotal: number
  tax: number
  total: number
  paymentMethod: "full" | "partial" | "pending"
  amountPaid: number
  pendingAmount: number
  onClose: () => void
}

export default function ReceiptGenerator({
  items,
  subtotal,
  tax,
  total,
  paymentMethod,
  amountPaid,
  pendingAmount,
  onClose,
}: ReceiptGeneratorProps) {
  const [copied, setCopied] = useState(false)
  const [shareSuccess, setShareSuccess] = useState(false)
  const receiptDate = new Date().toLocaleDateString("es-CO")
  const receiptTime = new Date().toLocaleTimeString("es-CO")
  const receiptId = `RC-${Date.now()}`

  const generateReceiptText = () => {
    let text = "======================\n"
    text += "  RECIBO DE COMPRA\n"
    text += "======================\n\n"
    text += `Recibo: ${receiptId}\n`
    text += `Fecha: ${receiptDate}\n`
    text += `Hora: ${receiptTime}\n\n`
    text += "======================\n"
    text += " DETALLE DE PRODUCTOS\n"
    text += "======================\n\n"

    items.forEach((item) => {
      text += `${item.name}\n`
      text += `Cantidad: ${item.quantity} x $${item.price.toFixed(2)}\n`
      text += `Subtotal: $${item.total.toFixed(2)}\n`
      if (item.expirationDate) {
        text += `Vence: ${new Date(item.expirationDate).toLocaleDateString("es-CO")}\n`
      }
      text += "\n"
    })

    text += "=====================\n"
    text += "        RESUMEN\n"
    text += "=====================\n\n"
    text += `Subtotal:        $${subtotal.toFixed(2)}\n`
    text += `Impuesto (19%):  $${tax.toFixed(2)}\n`
    text += `TOTAL:           $${total.toFixed(2)}\n\n`
    text += "======================\n"
    text += "  INFORMACIÓN DE PAGO\n"
    text += "======================\n\n"
    text += `Método: ${
      paymentMethod === "full" ? "Pago Completo" : paymentMethod === "partial" ? "Pago Parcial" : "Saldo Pendiente"
    }\n`
    text += `Pagado:          $${amountPaid.toFixed(2)}\n`

    if (pendingAmount > 0) {
      text += `SALDO PENDIENTE: $${pendingAmount.toFixed(2)}\n`
      text += "⚠️ DEBE PAGAR EL SALDO PENDIENTE\n"
    }

    text += "\n======================\n"
    text += "¡Gracias por su compra!\n"
    text += "  lineservicesoft.net\n"
    text += "======================\n"

    return text
  }

  const downloadReceipt = () => {
    const text = generateReceiptText()
    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(text))
    element.setAttribute("download", `${receiptId}.txt`)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const shareReceipt = async () => {
    const text = generateReceiptText()

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Recibo ${receiptId}`,
          text: text,
        })
        setShareSuccess(true)
        setTimeout(() => setShareSuccess(false), 2000)
      } catch (error: any) {
        console.log("[v0] Share API error:", error.message)
        // Si el error es "AbortError", el usuario canceló. Si es otro, intenta WhatsApp
        if (error.name !== "AbortError") {
          shareViaWhatsApp(text)
        }
      }
    } else {
      // Si no hay Web Share API, usa WhatsApp
      shareViaWhatsApp(text)
    }
  }

  const shareViaWhatsApp = (text: string) => {
    const encodedText = encodeURIComponent(text)
    const whatsappUrl = `https://wa.me/?text=${encodedText}`
    window.open(whatsappUrl, "_blank")
    setShareSuccess(true)
    setTimeout(() => setShareSuccess(false), 2000)
  }

  const copyToClipboard = () => {
    const text = generateReceiptText()
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
      .catch((error) => {
        console.log("[v0] Clipboard error:", error)
      })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-6 rounded-2xl space-y-4"
    >
      {/* Vista previa del recibo */}
      <div className="bg-foreground/5 p-4 rounded-xl font-mono text-xs overflow-auto max-h-64 whitespace-pre-wrap">
        {generateReceiptText()}
      </div>

      {/* Botones de acción */}
      <div className="grid grid-cols-3 gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={downloadReceipt}
          className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gradient-to-br from-blue-400 to-blue-500 text-white hover:shadow-lg transition-all"
        >
          <Download size={20} />
          <span className="text-xs font-semibold">Descargar</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={shareReceipt}
          className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gradient-to-br from-green-400 to-green-500 text-white hover:shadow-lg transition-all"
        >
          {shareSuccess ? <Check size={20} /> : <MessageCircle size={20} />}
          <span className="text-xs font-semibold">{shareSuccess ? "¡Compartido!" : "Compartir"}</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={copyToClipboard}
          className="flex flex-col items-center gap-2 p-3 rounded-xl bg-gradient-to-br from-purple-400 to-purple-500 text-white hover:shadow-lg transition-all"
        >
          {copied ? <Check size={20} /> : <Copy size={20} />}
          <span className="text-xs font-semibold">{copied ? "¡Copiado!" : "Copiar"}</span>
        </motion.button>
      </div>

      {/* Alerta de saldo pendiente */}
      {pendingAmount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-red-100 border-2 border-red-300"
        >
          <p className="font-bold text-red-700 mb-1">⚠️ Saldo Pendiente</p>
          <p className="text-red-600 text-sm mb-3">
            Debe pagar <span className="font-bold">${pendingAmount.toFixed(2)}</span>
          </p>
          <div className="w-full bg-red-300 rounded-full h-2">
            <div
              className="bg-red-600 h-2 rounded-full transition-all"
              style={{ width: `${(amountPaid / total) * 100}%` }}
            />
          </div>
          <p className="text-xs text-red-600 mt-2">
            Pagado: ${amountPaid.toFixed(2)} de ${total.toFixed(2)}
          </p>
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClose}
        className="w-full bg-gradient-to-r from-primary to-primary/80 text-white py-3 rounded-xl font-semibold"
      >
        Finalizar
      </motion.button>
    </motion.div>
  )
}


