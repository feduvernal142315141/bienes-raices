"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const faqs = [
  {
    id: 1,
    question: "¿Cómo agendo una visita?",
    answer:
      "Puedes agendar una visita directamente por WhatsApp haciendo clic en cualquiera de los botones verdes de la página, o llenando el formulario de contacto. Nos pondremos en contacto contigo en menos de 24 horas.",
  },
  {
    id: 2,
    question: "¿Ofrecen asesoría para créditos hipotecarios?",
    answer:
      "Sí, contamos con asesores especializados que te ayudarán en todo el proceso de solicitud de crédito bancario. Trabajamos con los principales bancos de Nicaragua para conseguirte las mejores tasas.",
  },
  {
    id: 3,
    question: "¿Puedo publicar mis propiedades con ustedes?",
    answer:
      "Por supuesto. Si tienes una propiedad en venta o alquiler, contáctanos por WhatsApp y uno de nuestros agentes te explicará el proceso. Ofrecemos servicios de fotografía profesional, publicidad y gestión completa.",
  },
  {
    id: 4,
    question: "¿Cuáles son sus horarios de atención?",
    answer:
      "Nuestro horario de oficina es de lunes a viernes de 8:00 AM a 6:00 PM, y sábados de 9:00 AM a 2:00 PM. Sin embargo, puedes escribirnos por WhatsApp en cualquier momento y te responderemos a la brevedad.",
  },
]

export function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null)

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-4xl px-6 md:px-12">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-sans text-4xl font-bold text-primary md:text-5xl">Preguntas Frecuentes</h2>
          <p className="font-sans text-lg leading-relaxed text-muted-foreground">Resolvemos tus dudas más comunes</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="flex w-full items-center justify-between border-b border-gray-200 p-6 text-left transition-colors hover:bg-gray-50"
              >
                <span className="font-sans text-lg font-semibold text-primary">{faq.question}</span>
                <motion.div animate={{ rotate: openId === faq.id ? 180 : 0 }} transition={{ duration: 0.3 }}>
                  <ChevronDown className="h-5 w-5 text-primary" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-4">
                      <p className="font-sans leading-relaxed text-muted-foreground">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
