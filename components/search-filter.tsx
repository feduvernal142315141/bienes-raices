"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, X } from "lucide-react"

interface SearchFilterProps {
  onSearch: (query: string) => void
  placeholder?: string
}

export function SearchFilter({
  onSearch,
  placeholder = "Buscar por ubicación, características, habitaciones...",
}: SearchFilterProps) {
  const [query, setQuery] = useState("")
  const [isFocused, setIsFocused] = useState(false)

  const handleSearch = (value: string) => {
    setQuery(value)
    onSearch(value)
  }

  const handleClear = () => {
    setQuery("")
    onSearch("")
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <div className="relative">
        <div
          className={`relative flex items-center overflow-hidden rounded-xl border bg-white shadow-md transition-all duration-300 ${
            isFocused ? "border-[#001F3F] shadow-lg ring-2 ring-[#001F3F]/10" : "border-gray-200"
          }`}
        >
          <div className="pointer-events-none absolute left-4 flex items-center">
            <Search
              className={`h-5 w-5 transition-colors duration-300 ${isFocused ? "text-[#001F3F]" : "text-gray-400"}`}
            />
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            className="w-full py-3 pl-12 pr-12 font-sans text-base text-[#0F172A] placeholder:text-gray-400 focus:outline-none md:py-3.5 md:text-base"
          />

          {query && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleClear}
              className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 transition-all duration-200 hover:bg-gray-200 active:scale-95"
              aria-label="Limpiar búsqueda"
            >
              <X className="h-4 w-4 text-gray-600" />
            </motion.button>
          )}
        </div>

        {/* Search suggestions */}
        {isFocused && !query && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute z-10 mt-2 w-full rounded-xl border border-gray-200 bg-white p-4 shadow-xl"
          >
            <p className="mb-2 font-sans text-sm font-semibold text-[#0F172A]">Búsquedas populares:</p>
            <div className="flex flex-wrap gap-2">
              {["Managua", "Granada", "3 habitaciones", "Piscina", "Amueblado", "Vista al lago"].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSearch(suggestion)}
                  className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 font-sans text-sm text-gray-700 transition-all duration-200 hover:border-[#001F3F] hover:bg-[#E6F0FF] hover:text-[#001F3F] active:scale-95"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Active search indicator */}
      {query && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex items-center gap-2"
        >
          <span className="font-sans text-sm text-[#6B7280]">
            Buscando: <span className="font-semibold text-[#001F3F]">{query}</span>
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}
