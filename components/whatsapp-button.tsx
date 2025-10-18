"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  const handleClick = () => {
    window.open(
      "https://wa.me/50500000000?text=Hola,%20me%20interesa%20conocer%20más%20sobre%20las%20propiedades",
      "_blank",
    )
  }

  return (
    <motion.button
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: [
          "0 0 20px rgba(37, 211, 102, 0.4)",
          "0 0 30px rgba(37, 211, 102, 0.6)",
          "0 0 20px rgba(37, 211, 102, 0.4)",
        ],
      }}
      transition={{
        boxShadow: {
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        },
      }}
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] shadow-2xl transition-all duration-300 hover:bg-[#20BD5A] md:bottom-8 md:right-8 md:h-20 md:w-20"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="h-8 w-8 text-white md:h-10 md:w-10" />
      <span className="absolute -right-1 -top-1 flex h-6 w-6 animate-ping rounded-full bg-[#25D366] opacity-75" />
    </motion.button>
  )
}
