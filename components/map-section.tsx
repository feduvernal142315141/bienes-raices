"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin } from "lucide-react"

export function MapSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section ref={ref} className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-sans text-4xl font-bold text-primary md:text-5xl">Nuestra Ubicación</h2>
          <div className="mx-auto my-4 h-[2px] w-16 bg-[#D4AF37]" />
          <p className="font-sans text-lg leading-relaxed text-muted-foreground">
            Visitá nuestras propiedades en Managua y alrededores
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
          className="relative overflow-hidden rounded-2xl shadow-xl transition-all duration-300"
        >
          <div className="absolute left-8 top-8 z-10 rounded-xl bg-white/95 p-4 shadow-lg backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-sans text-lg font-bold text-primary">Estamos aquí</p>
                <p className="font-sans text-sm text-muted-foreground">Managua, Nicaragua</p>
              </div>
            </div>
          </div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124416.77649490818!2d-86.35045842343751!3d12.136389000000008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f7155400c6d0303%3A0x6b1f0c0e0e0e0e0e!2sManagua%2C%20Nicaragua!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-video w-full"
          />
        </motion.div>
      </div>
    </section>
  )
}
