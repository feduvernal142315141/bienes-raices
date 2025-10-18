"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCircle, ChevronDown } from "lucide-react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleWhatsAppClick = () => {
    window.open(
      "https://wa.me/50500000000?text=Hola,%20me%20interesa%20conocer%20más%20sobre%20las%20propiedades",
      "_blank",
    )
  }

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          poster="/modern-luxury-house-nicaragua-aerial-view.jpg"
        >
          <source src="/aerial-view-modern-house-nicaragua.jpg" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#001F3F]/60 via-[#002B5B]/70 to-[#002B5B]/90" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-5xl px-6 text-center md:px-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 font-sans text-5xl font-bold leading-tight tracking-tight text-balance text-white drop-shadow-md md:text-7xl lg:text-8xl"
        >
          Encuentra tu próximo hogar en Nicaragua
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-10 font-sans text-xl leading-relaxed text-pretty text-white/95 drop-shadow-md md:text-2xl"
        >
          Casas y apartamentos en venta y alquiler con asesoría personalizada
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <Button
              onClick={handleWhatsAppClick}
              size="lg"
              className="group bg-[#25D366] px-8 py-6 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-[#20BD5A] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] active:scale-95"
            >
              <MessageCircle className="mr-3 h-6 w-6 transition-transform group-hover:rotate-12" />
              Contáctanos por WhatsApp
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 flex items-center justify-center gap-2"
        >
          <div className="h-px w-16 bg-[#D4AF37]" />
          <div className="h-2 w-2 rotate-45 bg-[#D4AF37]" />
          <div className="h-px w-16 bg-[#D4AF37]" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1, y: [0, 10, 0] } : {}}
        transition={{
          opacity: { duration: 0.8, delay: 1 },
          y: { duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
        }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm font-medium text-white/90">Explora</span>
          <ChevronDown className="h-8 w-8 text-[#D4AF37]" />
        </div>
      </motion.div>
    </section>
  )
}
