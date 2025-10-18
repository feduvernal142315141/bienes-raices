"use client"

import React from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bed, Bath, Maximize, MapPin, Eye } from "lucide-react"
import Image from "next/image"

interface PropertyCardProps {
  property: {
    id: number
    title: string
    location: string
    price: string
    category: string
    bedrooms: number
    bathrooms: number
    area: string
    image: string
  }
  onClick: () => void
  index: number
}

const categoryLabels = {
  venta: "En Venta",
  alquiler: "En Alquiler",
  proyectos: "Proyecto",
}

const categoryColors = {
  venta: "bg-blue-100 text-blue-800",
  alquiler: "bg-green-100 text-green-800",
  proyectos: "bg-purple-100 text-purple-800",
}

export const PropertyCard = React.memo(function PropertyCard({
  property,
  onClick,
  index,
}: PropertyCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl border border-gray-100 shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-xl hover:shadow-gray-300">
      <div className="relative h-64 overflow-hidden rounded-xl group">
        <Image
          src={property.image}
          alt={property.title}
          width={400}
          height={300}
          priority={index === 0}
          placeholder="blur"
          blurDataURL="/placeholder.jpg"
          className="object-cover w-full h-full transition-transform duration-500 ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Overlay con texto en hover */}
        <div className="absolute inset-0 flex items-center justify-center bg-[#002B5B]/0 opacity-0 transition-all duration-500 ease-out group-hover:bg-[#002B5B]/70 group-hover:opacity-100">
          <span className="font-sans text-lg font-semibold text-white">Ver más detalles</span>
        </div>

        {/* Etiqueta de categoría */}
        <div className="absolute left-4 top-4">
          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${categoryColors[property.category as keyof typeof categoryColors]}`}
          >
            {categoryLabels[property.category as keyof typeof categoryLabels]}
          </span>
        </div>

        {/* Precio */}
        <div className="absolute bottom-4 right-4 rounded-full bg-[#D4AF37]/90 px-4 py-2 font-semibold text-white shadow-lg backdrop-blur-sm">
          {property.price}
        </div>
      </div>

      <CardContent className="p-6">
        <h3 className="mb-2 font-sans text-2xl font-bold text-balance text-primary line-clamp-1">
          {property.title}
        </h3>

        <div className="mb-4 flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4 text-[#D4AF37]" />
          <span className="font-sans text-sm line-clamp-1">{property.location}</span>
        </div>

        <div className="mb-6 flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex items-center gap-2">
            <Bed className="h-5 w-5 text-primary" />
            <span className="font-sans text-sm font-medium">{property.bedrooms}</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="h-5 w-5 text-primary" />
            <span className="font-sans text-sm font-medium">{property.bathrooms}</span>
          </div>
          <div className="flex items-center gap-2">
            <Maximize className="h-5 w-5 text-primary" />
            <span className="font-sans text-sm font-medium">{property.area}</span>
          </div>
        </div>

        <Button
          onClick={onClick}
          className="w-full min-h-12 bg-[#25D366] font-semibold text-white transition-all duration-300 hover:bg-[#20BD5A] hover:shadow-lg hover:shadow-[#25D366]/30 active:scale-95"
        >
          <Eye className="mr-2 h-5 w-5" />
          Ver detalles
        </Button>
      </CardContent>
    </Card>
  )
})
