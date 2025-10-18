"use client"

import { motion } from "framer-motion"
import { CategoryFilter } from "@/components/category-filter"
import { SearchFilter } from "@/components/search-filter"

interface FilterSectionProps {
  activeCategory: "venta" | "alquiler" | "proyectos"
  onCategoryChange: (category: "venta" | "alquiler" | "proyectos") => void
  onSearch: (query: string) => void
}

export function FilterSection({ activeCategory, onCategoryChange, onSearch }: FilterSectionProps) {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-6 md:py-8">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
        >
          {/* Tabs section */}
          <div className="border-b border-gray-100 bg-gray-50/50 px-4 py-3 md:px-6 md:py-4">
            <CategoryFilter activeCategory={activeCategory} onCategoryChange={onCategoryChange} />
          </div>

          {/* Search section */}
          <div className="px-4 py-4 md:px-6 md:py-5">
            <SearchFilter onSearch={onSearch} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
