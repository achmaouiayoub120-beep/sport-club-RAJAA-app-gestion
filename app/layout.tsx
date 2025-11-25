import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Raja Club Athletic - Système de Gestion",
  description: "Système de gestion professionnel pour les adhérents et activités de Raja Club Athletic",
  icons: {
    icon: [
      {
        url: "/favicon-16x16.jpg",
        sizes: "16x16",
        type: "image/jpeg",
      },
      {
        url: "/favicon-32x32.jpg",
        sizes: "32x32",
        type: "image/jpeg",
      },
      {
        url: "/favicon-48x48.jpg",
        sizes: "48x48",
        type: "image/jpeg",
      },
      {
        url: "/favicon-64x64.jpg",
        sizes: "64x64",
        type: "image/jpeg",
      },
      {
        url: "/icon-192x192.jpg",
        sizes: "192x192",
        type: "image/jpeg",
      },
    ],
    apple: "/apple-touch-icon.jpg",
  },
  manifest: "/manifest.json",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
