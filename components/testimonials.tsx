"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    name: "Ana López",
    text: "Excelente atención, encontré mi casa en menos de una semana. El equipo fue muy profesional y me ayudaron en todo el proceso.",
    rating: 5,
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: 2,
    name: "Carlos Mendoza",
    text: "Muy satisfecho con el servicio. Me asesoraron en todo momento y conseguí el crédito bancario sin complicaciones.",
    rating: 5,
    image: "/placeholder.svg?height=50&width=50",
  },
  {
    id: 3,
    name: "María Rodríguez",
    text: "Recomendados al 100%. Profesionales, confiables y con excelentes propiedades. Encontré el apartamento perfecto para mi familia.",
    rating: 5,
    image: "/placeholder.svg?height=50&width=50",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="bg-gradient-to-b from-white via-gray-50 to-blue-50 py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 font-sans text-4xl font-bold text-primary md:text-5xl">Lo que dicen nuestros clientes</h2>
          <div className="mx-auto my-4 h-[2px] w-16 bg-[#D4AF37]" />
          <p className="font-sans text-lg leading-relaxed text-muted-foreground">
            Testimonios reales de personas que confiaron en nosotros
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="relative overflow-hidden rounded-2xl border-none shadow-xl">
                <Quote className="absolute -top-4 left-4 h-24 w-24 text-gray-200" />

                <CardContent className="relative p-12">
                  <div className="mb-6 flex gap-1">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>

                  <p className="mb-8 font-sans text-xl leading-relaxed text-muted-foreground">
                    {testimonials[currentIndex].text}
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={testimonials[currentIndex].image || "/placeholder.svg"}
                        alt={testimonials[currentIndex].name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="font-sans text-lg font-semibold text-primary">— {testimonials[currentIndex].name}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-8 bg-[#D4AF37]" : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="h-full rounded-2xl border-none shadow-lg shadow-gray-200 transition-shadow hover:shadow-xl">
                <CardContent className="p-8">
                  <div className="mb-4 flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>
                  <p className="mb-6 font-sans leading-relaxed text-muted-foreground">{testimonial.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="font-sans font-semibold text-primary">— {testimonial.name}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
