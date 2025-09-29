import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { MainNav } from "@/components/main-nav"
import { Footer } from "@/components/footer"
import { AdminProvider } from "@/components/admin/admin-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Comunidad Campesina Nuevo Amanecer - Innovación y Excelencia",
  description:
    "Liderando el desarrollo sostenible en ganadería, minería y agricultura con compromiso y visión de futuro.",
  icons: {
    icon: "/icon-comunidad-campesina-nuevo-amanecer.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col bg-white text-gray-900`}>
        <AdminProvider>
          <MainNav />
          <main className="flex-1">{children}</main>
          <Footer />
        </AdminProvider>
      </body>
    </html>
  )
}
