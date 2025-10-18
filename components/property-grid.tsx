"use client"

import { motion, AnimatePresence } from "framer-motion"
import { PropertyCard } from "@/components/property-card"
import type { Property } from "@/lib/properties-data"
import { useState, useEffect } from "react"

// 🦴 Componente de Skeleton
function PropertySkeleton() {
  return (
    <div className="h-[400px] w-full animate-pulse rounded-2xl bg-gray-100" />
  )
}

interface PropertyGridProps {
  properties: Property[]
  onPropertyClick: (property: Property) => void
}

export function PropertyGrid({ properties, onPropertyClick }: PropertyGridProps) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400) // Simula carga
    return () => clearTimeout(timer)
  }, [properties])

  if (!properties.length && !loading) {
    return (
      <section className="bg-[#F8FAFC] py-16 text-center">
        <h3 className="mb-3 text-2xl font-bold text-[#0F172A]">No se encontraron propiedades</h3>
        <p className="text-gray-500">Intenta con otros términos o cambia de categoría.</p>
      </section>
    )
  }

  return (
    <section id="propiedades" className="bg-[#F8FAFC] py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="text-center mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-[#0F172A]"
          >
            Propiedades Destacadas
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 64 }}
            transition={{ duration: 0.6 }}
            className="mx-auto my-4 h-[2px] bg-[#FACC15]"
          />
          <p className="text-gray-500">
            {loading ? "Cargando propiedades..." : `${properties.length} propiedades encontradas`}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={loading ? "loading" : "grid"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          >
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <PropertySkeleton key={i} />)
              : properties.map((property, index) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onClick={() => onPropertyClick(property)}
                    index={index}
                  />
                ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
