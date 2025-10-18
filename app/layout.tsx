import type React from 'react'
import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import './globals.css'
import { AnalyticsClient } from './analytics-client' // 👈 importamos el cliente

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Bienes Raíces Nicaragua | Casas en Venta Managua | Alquileres Nicaragua',
  description:
    'Encuentra tu próximo hogar en Nicaragua. Casas y apartamentos en venta y alquiler en Managua, Granada y San Juan del Sur. Asesoría personalizada y créditos hipotecarios.',
  keywords: [
    'casas en venta Managua',
    'alquileres Nicaragua',
    'apartamentos Managua',
    'bienes raíces Nicaragua',
    'propiedades Granada',
    'casas San Juan del Sur',
    'créditos hipotecarios Nicaragua',
  ],
  openGraph: {
    title: 'Bienes Raíces Nicaragua | Encuentra tu Hogar Ideal',
    description: 'Casas y apartamentos en venta y alquiler con asesoría personalizada',
    type: 'website',
    locale: 'es_NI',
  },
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${poppins.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
        <AnalyticsClient /> {/* ✅ render seguro en cliente */}
      </body>
    </html>
  )
}
