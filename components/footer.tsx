"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#002B5B] to-[#001F3F] py-16 text-white">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('/placeholder.svg?height=100&width=100')] bg-repeat" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="mb-6 font-sans text-2xl font-bold text-[#D4AF37]">Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 flex-shrink-0 text-[#D4AF37]" />
                <p className="font-sans leading-relaxed">
                  Managua, Nicaragua
                  <br />
                  Plaza Central, Edificio 3, Oficina 201
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#D4AF37]" />
                <p className="font-sans">+505 0000 0000</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#D4AF37]" />
                <p className="font-sans">info@bienesraices.com</p>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="mb-6 font-sans text-2xl font-bold text-[#D4AF37]">Enlaces Rápidos</h3>
            <ul className="space-y-3 font-sans">
              <li>
                <a href="#" className="transition-colors hover:text-[#D4AF37]">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#propiedades" className="transition-colors hover:text-[#D4AF37]">
                  Propiedades en Venta
                </a>
              </li>
              <li>
                <a href="#propiedades" className="transition-colors hover:text-[#D4AF37]">
                  Propiedades en Alquiler
                </a>
              </li>
              <li>
                <a href="#proyectos" className="transition-colors hover:text-[#D4AF37]">
                  Proyectos
                </a>
              </li>
              <li>
                <a href="#contacto" className="transition-colors hover:text-[#D4AF37]">
                  Contacto
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="mb-6 font-sans text-2xl font-bold text-[#D4AF37]">Síguenos</h3>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-[#D4AF37] hover:shadow-lg hover:shadow-[#D4AF37]/50"
              >
                <Facebook className="h-6 w-6" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-[#D4AF37] hover:shadow-lg hover:shadow-[#D4AF37]/50"
              >
                <Instagram className="h-6 w-6" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-[#D4AF37] hover:shadow-lg hover:shadow-[#D4AF37]/50"
              >
                <Linkedin className="h-6 w-6" />
              </motion.a>
            </div>
            <div className="mt-8">
              <Image
                src="/abstract-logo.png"
                alt="Logo"
                width={48}
                height={48}
                className="h-12 w-auto opacity-90 mix-blend-overlay"
              />
            </div>
          </motion.div>
        </div>

        <div className="mx-auto my-8 h-[2px] w-16 bg-[#D4AF37]" />

        {/* Copyright */}
        <div className="mt-12 border-t border-white/20 pt-8 text-center">
          <p className="font-sans text-sm text-white/80">© 2025 KodeWave Solutions – Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
