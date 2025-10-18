// This structure is ready for future integration with Google Sheets API

export interface Property {
  id: number
  title: string
  description: string
  price: string
  category: "venta" | "alquiler" | "proyectos"
  location: string
  bedrooms: number
  bathrooms: number
  area: string
  image: string
  whatsappLink: string
  status: "disponible" | "vendido" | "alquilado" | "en construcción" | "preventa"
  features?: string[]
}

// This data structure matches Google Sheets columns:
// ID | Título | Descripción | Precio | Categoría | Ubicación | Habitaciones | Baños | Área | Foto | WhatsApp Link | Estado

export const propertiesData: Property[] = [
  // Venta
  {
    id: 1,
    title: "Casa Moderna en Managua",
    description:
      "Hermosa casa moderna con acabados de lujo, amplio jardín y garaje para 2 vehículos. Ubicada en zona residencial exclusiva.",
    price: "$285,000",
    category: "venta",
    location: "Las Colinas, Managua",
    bedrooms: 4,
    bathrooms: 3,
    area: "280 m²",
    image: "/modern-luxury-house-exterior-nicaragua-white-facad.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20la%20Casa%20Moderna%20en%20Managua",
    status: "disponible",
    features: ["Garaje", "Jardín", "Seguridad 24/7", "Piscina"],
  },
  {
    id: 2,
    title: "Apartamento de Lujo",
    description: "Apartamento completamente equipado con vista panorámica, piscina y gimnasio en el edificio.",
    location: "Zona Hippos, Managua",
    price: "$195,000",
    category: "venta",
    bedrooms: 3,
    bathrooms: 2,
    area: "150 m²",
    image: "/luxury-apartment-interior-modern-living-room-panor.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20el%20Apartamento%20de%20Lujo",
    status: "disponible",
    features: ["Vista panorámica", "Gimnasio", "Piscina", "Seguridad"],
  },
  {
    id: 3,
    title: "Villa con Vista al Lago",
    description: "Espectacular villa con vista directa al lago, terraza amplia, piscina privada y acabados premium.",
    location: "Granada",
    price: "$450,000",
    category: "venta",
    bedrooms: 5,
    bathrooms: 4,
    area: "380 m²",
    image: "/luxury-villa-lake-view-terrace-pool-granada-nicara.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20la%20Villa%20con%20Vista%20al%20Lago",
    status: "disponible",
    features: ["Vista al lago", "Piscina privada", "Terraza", "Jardín amplio"],
  },
  {
    id: 10,
    title: "Casa Colonial Restaurada",
    description:
      "Hermosa casa colonial completamente restaurada, conservando su arquitectura original con comodidades modernas.",
    location: "Granada Centro",
    price: "$320,000",
    category: "venta",
    bedrooms: 4,
    bathrooms: 3,
    area: "250 m²",
    image: "/colonial-house-restored-granada-nicaragua-courtyar.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20la%20Casa%20Colonial%20Restaurada",
    status: "disponible",
    features: ["Arquitectura colonial", "Patio central", "Aire acondicionado", "Parking"],
  },
  {
    id: 11,
    title: "Penthouse Exclusivo",
    description: "Penthouse de dos niveles con terraza privada, jacuzzi y vista 360° de la ciudad.",
    location: "Carretera Masaya, Managua",
    price: "$380,000",
    category: "venta",
    bedrooms: 4,
    bathrooms: 4,
    area: "320 m²",
    image: "/penthouse-terrace-city-view-jacuzzi-luxury-managua.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20el%20Penthouse%20Exclusivo",
    status: "disponible",
    features: ["Terraza privada", "Jacuzzi", "Vista 360°", "2 niveles", "Ascensor privado"],
  },
  {
    id: 12,
    title: "Casa de Playa",
    description: "Casa frente al mar con acceso directo a la playa, perfecta para vacaciones o inversión turística.",
    location: "San Juan del Sur",
    price: "$425,000",
    category: "venta",
    bedrooms: 3,
    bathrooms: 3,
    area: "200 m²",
    image: "/beach-house-ocean-view-san-juan-del-sur-nicaragua-.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20la%20Casa%20de%20Playa",
    status: "disponible",
    features: ["Frente al mar", "Acceso directo playa", "Rancho", "Piscina"],
  },
  // Alquiler
  {
    id: 4,
    title: "Apartamento Amueblado",
    description: "Apartamento completamente amueblado, listo para habitar. Incluye electrodomésticos y servicios.",
    location: "Altamira, Managua",
    price: "$850/mes",
    category: "alquiler",
    bedrooms: 2,
    bathrooms: 2,
    area: "95 m²",
    image: "/furnished-apartment-modern-interior-living-room-ma.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20el%20Apartamento%20Amueblado",
    status: "disponible",
    features: ["Amueblado", "Electrodomésticos", "Internet incluido", "Parking"],
  },
  {
    id: 5,
    title: "Casa en Residencial",
    description: "Casa espaciosa en residencial privado con seguridad 24/7, áreas verdes y parque infantil.",
    location: "Santo Domingo, Managua",
    price: "$1,200/mes",
    category: "alquiler",
    bedrooms: 3,
    bathrooms: 2,
    area: "180 m²",
    image: "/residential-house-gated-community-green-areas-nica.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20la%20Casa%20en%20Residencial",
    status: "disponible",
    features: ["Seguridad 24/7", "Áreas verdes", "Parque infantil", "Garaje"],
  },
  {
    id: 6,
    title: "Estudio Céntrico",
    description: "Estudio moderno en el centro de la ciudad, cerca de comercios, restaurantes y transporte público.",
    location: "Centro Managua",
    price: "$450/mes",
    category: "alquiler",
    bedrooms: 1,
    bathrooms: 1,
    area: "45 m²",
    image: "/studio-apartment-downtown-modern-compact-living-sp.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20el%20Estudio%20Céntrico",
    status: "disponible",
    features: ["Céntrico", "Amueblado", "Servicios incluidos"],
  },
  {
    id: 13,
    title: "Apartamento Ejecutivo",
    description: "Apartamento ideal para ejecutivos, completamente equipado con oficina y excelente ubicación.",
    location: "Los Robles, Managua",
    price: "$950/mes",
    category: "alquiler",
    bedrooms: 2,
    bathrooms: 2,
    area: "110 m²",
    image: "/executive-apartment-home-office-modern-workspace-m.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20el%20Apartamento%20Ejecutivo",
    status: "disponible",
    features: ["Oficina", "Amueblado", "Internet fibra óptica", "Gimnasio"],
  },
  {
    id: 14,
    title: "Casa Familiar Grande",
    description: "Amplia casa familiar con jardín, terraza y espacio para reuniones. Ideal para familias grandes.",
    location: "Villa Fontana, Managua",
    price: "$1,500/mes",
    category: "alquiler",
    bedrooms: 5,
    bathrooms: 3,
    area: "300 m²",
    image: "/large-family-house-spacious-garden-terrace-nicarag.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20la%20Casa%20Familiar%20Grande",
    status: "disponible",
    features: ["Jardín amplio", "Terraza", "Garaje 3 autos", "Cuarto servicio"],
  },
  {
    id: 15,
    title: "Loft Moderno",
    description: "Loft de concepto abierto con diseño minimalista, perfecto para jóvenes profesionales.",
    location: "Zona Rosa, Managua",
    price: "$700/mes",
    category: "alquiler",
    bedrooms: 1,
    bathrooms: 1,
    area: "75 m²",
    image: "/modern-loft-open-concept-minimalist-design-industr.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20el%20Loft%20Moderno",
    status: "disponible",
    features: ["Concepto abierto", "Diseño moderno", "Balcón", "Parking"],
  },
  // Proyectos
  {
    id: 7,
    title: "Residencial Las Palmas",
    description:
      "Proyecto residencial con casas modernas, áreas comunes, piscina y seguridad privada. Financiamiento disponible.",
    location: "Carretera Masaya",
    price: "Desde $165,000",
    category: "proyectos",
    bedrooms: 3,
    bathrooms: 2,
    area: "120 m²",
    image: "/residential-development-modern-houses-community-po.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20Residencial%20Las%20Palmas",
    status: "en construcción",
    features: ["Piscina común", "Seguridad privada", "Áreas verdes", "Financiamiento"],
  },
  {
    id: 8,
    title: "Torres del Sol",
    description: "Moderno complejo de apartamentos con amenidades de primera clase. Entrega en 2026.",
    location: "Managua Centro",
    price: "Desde $125,000",
    category: "proyectos",
    bedrooms: 2,
    bathrooms: 2,
    area: "85 m²",
    image: "/modern-apartment-towers-high-rise-building-constru.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20Torres%20del%20Sol",
    status: "en construcción",
    features: ["Gimnasio", "Piscina", "Salón eventos", "Parking techado"],
  },
  {
    id: 9,
    title: "Villas del Pacífico",
    description: "Exclusivas villas frente al mar con diseño contemporáneo y acabados de lujo. Inversión garantizada.",
    location: "San Juan del Sur",
    price: "Desde $320,000",
    category: "proyectos",
    bedrooms: 4,
    bathrooms: 3,
    area: "220 m²",
    image: "/luxury-beach-villas-pacific-ocean-contemporary-des.jpg",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20Villas%20del%20Pacífico",
    status: "preventa",
    features: ["Vista al mar", "Diseño contemporáneo", "Piscina privada", "Seguridad"],
  },
  {
    id: 16,
    title: "Condominio Verde",
    description: "Proyecto eco-friendly con paneles solares, jardines verticales y diseño sostenible.",
    location: "Ciudad Jardín, Managua",
    price: "Desde $145,000",
    category: "proyectos",
    bedrooms: 2,
    bathrooms: 2,
    area: "95 m²",
    image: "/placeholder.svg?height=400&width=600",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20Condominio%20Verde",
    status: "en construcción",
    features: ["Paneles solares", "Eco-friendly", "Jardines verticales", "Reciclaje"],
  },
  {
    id: 17,
    title: "Plaza Comercial Central",
    description: "Locales comerciales en ubicación estratégica, ideal para negocios y oficinas.",
    location: "Metrocentro, Managua",
    price: "Desde $85,000",
    category: "proyectos",
    bedrooms: 0,
    bathrooms: 1,
    area: "50 m²",
    image: "/placeholder.svg?height=400&width=600",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20Plaza%20Comercial%20Central",
    status: "preventa",
    features: ["Ubicación estratégica", "Alto tráfico", "Parking amplio", "Seguridad"],
  },
  {
    id: 18,
    title: "Residencial Montaña Verde",
    description: "Casas de montaña con clima fresco, vistas espectaculares y tranquilidad absoluta.",
    location: "Diriamba",
    price: "Desde $180,000",
    category: "proyectos",
    bedrooms: 3,
    bathrooms: 2,
    area: "140 m²",
    image: "/placeholder.svg?height=400&width=600",
    whatsappLink: "https://wa.me/50500000000?text=Me%20interesa%20Residencial%20Montaña%20Verde",
    status: "en construcción",
    features: ["Clima fresco", "Vistas panorámicas", "Naturaleza", "Seguridad privada"],
  },
]

// Helper function to filter properties by category
export function getPropertiesByCategory(category: "venta" | "alquiler" | "proyectos"): Property[] {
  return propertiesData.filter((property) => property.category === category)
}

// Helper function to get property by ID
export function getPropertyById(id: number): Property | undefined {
  return propertiesData.find((property) => property.id === id)
}

export function searchProperties(query: string, category?: "venta" | "alquiler" | "proyectos"): Property[] {
  const normalizedQuery = query.toLowerCase().trim()

  if (!normalizedQuery) {
    return category ? getPropertiesByCategory(category) : propertiesData
  }

  const properties = category ? getPropertiesByCategory(category) : propertiesData

  return properties.filter((property) => {
    // Search in title
    if (property.title.toLowerCase().includes(normalizedQuery)) return true

    // Search in location
    if (property.location.toLowerCase().includes(normalizedQuery)) return true

    // Search in description
    if (property.description.toLowerCase().includes(normalizedQuery)) return true

    // Search in features
    if (property.features?.some((feature) => feature.toLowerCase().includes(normalizedQuery))) return true

    // Search by number of bedrooms (e.g., "3 habitaciones", "3 cuartos")
    if (normalizedQuery.match(/\d+/) && normalizedQuery.includes("habitacion")) {
      const bedrooms = Number.parseInt(normalizedQuery.match(/\d+/)?.[0] || "0")
      if (property.bedrooms === bedrooms) return true
    }

    // Search by number of bathrooms
    if (normalizedQuery.match(/\d+/) && normalizedQuery.includes("baño")) {
      const bathrooms = Number.parseInt(normalizedQuery.match(/\d+/)?.[0] || "0")
      if (property.bathrooms === bathrooms) return true
    }

    return false
  })
}
