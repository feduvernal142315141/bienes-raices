"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight, Bed, Bath, Maximize, MapPin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PropertyModalProps {
  property: {
    id: number
    title: string
    location: string
    price: string
    bedrooms: number
    bathrooms: number
    area: string
    image: string
  }
  onClose: () => void
}

export function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Simulated gallery images (in real app, property would have multiple images)
  const images = [property.image, property.image, property.image]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleWhatsAppClick = () => {
    const message = `Hola, me interesa agendar una visita para: ${property.title} - ${property.location}`
    window.open(`https://wa.me/50500000000?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 shadow-lg transition-all hover:bg-white hover:shadow-xl"
          >
            <X className="h-6 w-6 text-primary" />
          </button>

          {/* Image gallery slider */}
          <div className="relative h-96 overflow-hidden">
            <img
              src={images[currentImageIndex] || "/placeholder.svg"}
              alt={property.title}
              className="h-full w-full object-cover"
            />

            {/* Navigation arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg transition-all hover:bg-white hover:shadow-xl"
            >
              <ChevronLeft className="h-6 w-6 text-primary" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg transition-all hover:bg-white hover:shadow-xl"
            >
              <ChevronRight className="h-6 w-6 text-primary" />
            </button>

            {/* Image indicators */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === currentImageIndex ? "w-8 bg-[#D4AF37]" : "bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Property details */}
          <div className="p-8">
            <div className="mb-6">
              <h2 className="mb-2 font-sans text-3xl font-bold text-primary">{property.title}</h2>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-[#D4AF37]" />
                <span className="font-sans text-lg">{property.location}</span>
              </div>
            </div>

            <div className="mb-6 text-4xl font-bold text-[#D4AF37]">{property.price}</div>

            {/* Features */}
            <div className="mb-8 grid grid-cols-3 gap-4 rounded-2xl bg-secondary p-6">
              <div className="flex flex-col items-center gap-2">
                <Bed className="h-8 w-8 text-primary" />
                <span className="font-sans text-sm text-muted-foreground">Habitaciones</span>
                <span className="font-sans text-xl font-bold text-primary">{property.bedrooms}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Bath className="h-8 w-8 text-primary" />
                <span className="font-sans text-sm text-muted-foreground">Baños</span>
                <span className="font-sans text-xl font-bold text-primary">{property.bathrooms}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Maximize className="h-8 w-8 text-primary" />
                <span className="font-sans text-sm text-muted-foreground">Área</span>
                <span className="font-sans text-xl font-bold text-primary">{property.area}</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="mb-4 font-sans text-2xl font-bold text-primary">Descripción</h3>
              <p className="font-sans leading-relaxed text-muted-foreground">
                Esta hermosa propiedad cuenta con acabados de primera calidad, amplios espacios y excelente ubicación.
                Perfecta para familias que buscan comodidad y estilo. Incluye estacionamiento, áreas verdes y seguridad
                24/7.
              </p>
            </div>

            {/* Características adicionales */}
            <div className="mb-8">
              <h3 className="mb-4 font-sans text-2xl font-bold text-primary">Características</h3>
              <ul className="grid grid-cols-2 gap-3 font-sans text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                  Estacionamiento techado
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                  Cocina equipada
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                  Aire acondicionado
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                  Seguridad 24/7
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                  Áreas verdes
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                  Cerca de centros comerciales
                </li>
              </ul>
            </div>

            {/* Trust message */}
            <div className="mb-6 rounded-2xl bg-secondary p-6 text-center">
              <p className="font-sans text-lg leading-relaxed text-primary">
                Te ayudamos en todo el proceso, desde la visita hasta el crédito bancario.
              </p>
            </div>

            {/* Fixed WhatsApp button */}
            <Button
              onClick={handleWhatsAppClick}
              className="w-full bg-[#25D366] py-6 text-lg font-semibold text-white transition-all duration-300 hover:bg-[#20BD5A] hover:shadow-lg"
            >
              <MessageCircle className="mr-2 h-6 w-6" />
              Agendar visita por WhatsApp
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
