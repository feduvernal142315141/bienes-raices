"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { ScrollProgress } from "@/components/scroll-progress"
import { Hero } from "@/components/hero"
import { FilterSection } from "@/components/filter-section"
import { PropertyGrid } from "@/components/property-grid"
import { ContactForm } from "@/components/contact-form"
import { MapSection } from "@/components/map-section"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { PropertyModal } from "@/components/property-modal"
import { getPropertiesByCategory, searchProperties } from "@/lib/properties-data"
import type { Property } from "@/lib/properties-data"

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<"venta" | "alquiler" | "proyectos">("venta")
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [isPageLoaded, setIsPageLoaded] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([])

  useEffect(() => {
    setIsPageLoaded(true)
  }, [])

  useEffect(() => {
    let properties: Property[]

    if (searchQuery) {
      properties = searchProperties(searchQuery, activeCategory)
    } else {
      properties = getPropertiesByCategory(activeCategory)
    }

    setFilteredProperties(properties)
  }, [activeCategory, searchQuery])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleCategoryChange = (category: "venta" | "alquiler" | "proyectos") => {
    setActiveCategory(category)
    setSearchQuery("")
  }

  return (
    <main className={`scroll-smooth transition-opacity duration-[600ms] ${isPageLoaded ? "opacity-100" : "opacity-0"}`}>
      <ScrollProgress />
      <Navbar />
      <Hero />

      <FilterSection activeCategory={activeCategory} onCategoryChange={handleCategoryChange} onSearch={handleSearch} />

      <PropertyGrid properties={filteredProperties} onPropertyClick={setSelectedProperty} />
      <ContactForm />
      <MapSection />
      <Testimonials />
      <FAQ />
      <Footer />
      <WhatsAppButton />
      {selectedProperty && <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />}
    </main>
  )
}
