"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { ScrollingText } from "@/components/scrolling-text"
import { BookViewer } from "@/components/book-viewer"
import { ImageSlider } from "@/components/image-slider"

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const sliderImages = [
    "/proyectos01.jpg?height=600&width=1200",
    "/placeholder.svg?height=600&width=1200",
    "/placeholder.svg?height=600&width=1200",
  ]

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Hero section with background image */}
      <div className="relative flex-1 flex flex-col items-center justify-start text-center px-4 py-20 md:py-28 lg:py-36 min-h-screen">
  {/* Background image with overlay and gradient */}
  <div
    className="absolute inset-0 bg-cover bg-center z-0"
    style={{
      backgroundImage: "url('/fondo-nuevo-amanecer.jpg')",
      backgroundPosition: "center",
      backgroundSize: "cover",
    }}
  >
    <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 to-black/30 z-0"></div>
  </div>

  {/* Content */}
  <div
    className={cn(
      "relative z-10 max-w-5xl mx-auto space-y-3 sm:space-y-4 transition-all duration-1000 transform",
      isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
    )}
  >
    {/* Logo grande (más arriba) */}
    <div className="flex justify-center animate-fade-in-1 mt-[-1rem]">
      <img
        src="/logo-icon-comunidad-campesina-nuevo-amanecer.png"
        alt="Logo Comunidad Campesina Nuevo Amanecer"
        className="w-48 sm:w-60 md:w-72 lg:w-80 h-auto drop-shadow-xl"
      />
    </div>

    {/* Título más pegado al logo */}
    <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tighter text-white leading-tight animate-fade-in-2 mt-1">
      <span className="block">Comunidad Campesina</span>
      <span className="block mt-1 text-red-500">Nuevo Amanecer</span>
    </h1>

    <p className="text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto animate-fade-in-3 px-4 mt-2">
      Liderando el desarrollo sostenible con compromiso y visión de futuro.
    </p>

    <div className="flex justify-center mt-6 animate-fade-in-4">
      <div className="relative">
        <Link
          href="/nosotros"
          className="inline-flex items-center justify-center rounded-full bg-red-700 w-16 h-16 sm:w-20 sm:h-10 text-white shadow-lg transition-all duration-300 hover:bg-red-800 hover:shadow-red-700/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 animate-bounce-slow group hover:scale-110"
        >
          <ChevronRight className="h-6 w-6 sm:h-8 sm:w-8 group-hover:translate-x-1 transition-transform" />
          <span className="sr-only">Conócenos</span>
        </Link>
        <span className="absolute -bottom-8 sm:-bottom-7 left-1/2 -translate-x-1/2 text-white font-medium text-sm sm:text-base">
          Conócenos
        </span>
      </div>
    </div>
  </div>
</div>


      {/* Scrolling text */}
      <ScrollingText text="Innovación • Excelencia • Sostenibilidad • Compromiso • Calidad • Responsabilidad • Futuro • Desarrollo" />

      {/* Image Slider */}
      {/* <section className="py-8 sm:py-12 md:py-16 bg-gray-50">
        <div className="container px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-10 text-black">
            Nuestros <span className="text-red-700">Proyectos</span>
          </h2>
          <ImageSlider images={sliderImages} />
        </div>
      </section> */}

      {/* Book section 
      <section className="py-8 sm:py-12 md:py-16 bg-white">
        <div className="container px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-10 text-black">
            Descubre <span className="text-red-700">Nuestra Historia</span>
          </h2>
          <div className="flex justify-center">
            <BookViewer />
          </div>
        </div>
      </section>
      */}

      {/* Floating action button */}
      <button
        className="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg hover:bg-red-700 transition-all duration-300 hover:scale-110 z-50 animate-pulse"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ChevronRight className="rotate-[-90deg] h-4 w-4 sm:h-5 sm:w-5" />
      </button>
    </div>
  )
}
