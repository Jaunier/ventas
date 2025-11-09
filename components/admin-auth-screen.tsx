"use client"

import { motion } from "framer-motion"
import { Mail, ArrowLeft, Loader } from "lucide-react"
import { useState } from "react"

interface AdminAuthScreenProps {
  onBack: () => void
  onAuthSuccess: () => void
}

export default function AdminAuthScreen({ onBack, onAuthSuccess }: AdminAuthScreenProps) {
  const [step, setStep] = useState<"email" | "code">("email")
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [generatedCode, setGeneratedCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Simular envío de código por correo
  const handleSendCode = async () => {
    setLoading(true)
    setError("")

    try {
      // Simular validación de email
      if (!email.includes("@")) {
        setError("Correo electrónico inválido")
        setLoading(false)
        return
      }

      // Generar código de 6 dígitos
      const newCode = Math.floor(100000 + Math.random() * 900000).toString()
      setGeneratedCode(newCode)

      // Simular envío
      console.log(`[v0] Código enviado a ${email}: ${newCode}`)
      alert(`Código de verificación: ${newCode}\n(En producción se enviaría por correo)`)

      setStep("code")
    } catch (err) {
      setError("Error al enviar el código")
    }

    setLoading(false)
  }

  // Validar código ingresado
  const handleVerifyCode = () => {
    if (code === generatedCode) {
      setError("")
      onAuthSuccess()
    } else {
      setError("Código incorrecto. Intenta de nuevo.")
    }
  }

  return (
    <div className="min-h-screen pt-8 px-4 pb-24">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-8"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="glass p-3 rounded-full"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <h1 className="text-2xl font-bold text-foreground">Acceso Administrador</h1>
      </motion.div>

      {/* Contenedor principal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-3xl p-8 space-y-6 max-w-md mx-auto"
      >
        {/* Título */}
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground mb-2">
            {step === "email" ? "Ingresa tu correo" : "Verifica tu código"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {step === "email" ? "Te enviaremos un código de verificación" : "Ingresa el código que recibiste"}
          </p>
        </div>

        {/* Formulario */}
        <div className="space-y-4">
          {step === "email" ? (
            <>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Correo Electrónico</label>
                <div className="glass px-4 py-3 rounded-xl flex items-center gap-2 border border-white/20">
                  <Mail size={20} className="text-muted-foreground flex-shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError("")
                    }}
                    placeholder="admin@dairyapp.com"
                    className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
                  />
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-600 text-sm"
                >
                  {error}
                </motion.div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSendCode}
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Enviando...
                  </>
                ) : (
                  "Enviar Código"
                )}
              </motion.button>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Código de Verificación</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value)
                    setError("")
                  }}
                  placeholder="000000"
                  maxLength={6}
                  className="w-full glass px-4 py-3 rounded-xl text-center text-2xl tracking-widest font-mono outline-none text-foreground placeholder-muted-foreground border border-white/20"
                />
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-600 text-sm"
                >
                  {error}
                </motion.div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleVerifyCode}
                disabled={code.length !== 6}
                className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 rounded-xl font-semibold disabled:opacity-50"
              >
                Verificar Código
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setStep("email")
                  setCode("")
                  setEmail("")
                  setGeneratedCode("")
                }}
                className="w-full glass py-2 rounded-xl font-semibold text-foreground"
              >
                Usar otro correo
              </motion.button>
            </>
          )}
        </div>

        {/* Ayuda */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            {step === "email" ? "¿Problemas?" : "¿No recibiste el código?"} <br />
            Contacta al soporte técnico
          </p>
        </div>
      </motion.div>
    </div>
  )
}
