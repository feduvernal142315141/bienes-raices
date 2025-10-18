"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, Send, User, Phone, Mail, Loader2 } from "lucide-react"

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simular envío
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSuccess(true)
    setFormData({ name: "", phone: "", email: "", message: "" })

    setTimeout(() => setIsSuccess(false), 3000)
  }

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/50500000000?text=Hola, me gustaría obtener más información", "_blank")
  }

  return (
    <section id="contacto" className="bg-white py-20 shadow-inner">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-sans text-4xl font-bold text-balance text-primary md:text-5xl">Contáctanos</h2>
          <div className="mx-auto my-4 h-[2px] w-16 bg-[#D4AF37]" />
          <p className="font-sans text-lg leading-relaxed text-pretty text-muted-foreground">
            Déjanos tus datos y te contactaremos a la brevedad
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="relative">
            <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Nombre completo"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="h-14 border-gray-300 pl-12 font-sans text-base focus:border-[#002B5B] focus:ring-2 focus:ring-blue-100 md:h-16"
            />
          </div>

          <div className="relative">
            <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="tel"
              placeholder="Teléfono"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="h-14 border-gray-300 pl-12 font-sans text-base focus:border-[#002B5B] focus:ring-2 focus:ring-blue-100 md:h-16"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Correo electrónico"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="h-14 border-gray-300 pl-12 font-sans text-base focus:border-[#002B5B] focus:ring-2 focus:ring-blue-100 md:h-16"
            />
          </div>

          <div>
            <Textarea
              placeholder="Mensaje"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={5}
              className="border-gray-300 font-sans text-base focus:border-[#002B5B] focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || isSuccess}
            className="w-full min-h-14 bg-gradient-to-r from-[#002B5B] to-[#003D7A] py-6 text-lg font-semibold text-white transition-all duration-300 hover:shadow-lg active:scale-95 disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Enviando...
              </>
            ) : isSuccess ? (
              <>¡Mensaje enviado con éxito!</>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Enviar mensaje
              </>
            )}
          </Button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="mb-4 font-sans text-muted-foreground">O escríbenos directamente por WhatsApp</p>
          <Button
            onClick={handleWhatsAppClick}
            className="min-h-14 bg-[#25D366] px-8 font-semibold text-white transition-all duration-300 hover:bg-[#20BD5A] hover:shadow-lg hover:shadow-[#25D366]/30 active:scale-95"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Abrir WhatsApp
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
