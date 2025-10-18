"use client"

import { motion } from "framer-motion"

interface CategoryFilterProps {
  activeCategory: "venta" | "alquiler" | "proyectos"
  onCategoryChange: (category: "venta" | "alquiler" | "proyectos") => void
}

export function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  const categories = [
    { id: "venta" as const, label: "Venta" },
    { id: "alquiler" as const, label: "Alquiler" },
    { id: "proyectos" as const, label: "Proyectos" },
  ]

  return (
    <div className="flex items-center justify-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide md:gap-3">
      {categories.map((category) => {
        const isActive = activeCategory === category.id
        return (
          <motion.button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`relative px-4 py-2 font-sans text-base font-semibold transition-all duration-300 md:px-6 md:py-2.5 md:text-lg ${
              isActive ? "text-[#001F3F]" : "text-gray-500 hover:text-[#001F3F]"
            }`}
          >
            {category.label}

            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-1 bg-[#FACC15]"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
