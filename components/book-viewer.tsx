"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const pages = [
  {
    title: "Nuestra Historia",
    content:
      "Fundada en 1985, la Comunidad Campesina Nuevo Amanecer comenzó como un pequeño negocio familiar dedicado a la agricultura tradicional. Con el paso de los años, gracias a la visión innovadora de sus fundadores, fuimos expandiendo nuestras operaciones hacia otros sectores clave.",
  },
  {
    title: "Transformación y Crecimiento",
    content:
      "En la década de los 90, implementamos nuevas tecnologías que revolucionaron nuestros procesos productivos. Esta apuesta por la innovación nos permitió crecer exponencialmente y diversificar nuestras actividades hacia la ganadería y más tarde la minería.",
  },
  {
    title: "Compromiso Sostenible",
    content:
      "A partir del año 2000, consolidamos nuestro compromiso con la sostenibilidad, desarrollando prácticas responsables con el medio ambiente en todos nuestros sectores. Fuimos pioneros en implementar sistemas de producción que reducen significativamente nuestra huella ecológica.",
  },
  {
    title: "Proyección Internacional",
    content:
      "Durante la última década, hemos expandido nuestras operaciones internacionalmente, llevando nuestro modelo de negocio sostenible a diversos países. Nos hemos convertido en un referente global en la implementación de prácticas responsables en ganadería, minería y agricultura.",
  },
  {
    title: "Futuro Innovador",
    content:
      "Nuestro futuro está enfocado en continuar liderando la transición hacia modelos productivos más inteligentes y sostenibles. Invertimos continuamente en investigación y desarrollo para encontrar soluciones a los desafíos del mañana, manteniendo siempre nuestro compromiso con las comunidades y el planeta.",
  },
]

export function BookViewer() {
  const [currentPage, setCurrentPage] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const [direction, setDirection] = useState<"next" | "prev">("next")
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    audioRef.current = new Audio("https://assets.mixkit.co/active_storage/sfx/212/212-preview.mp3")
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch((e) => console.log("Error playing sound:", e))
    }
  }

  const nextPage = () => {
    if (currentPage < pages.length - 1 && !flipping) {
      setDirection("next")
      setFlipping(true)
      playSound()
      setTimeout(() => {
        setCurrentPage((prev) => prev + 1)
        setFlipping(false)
      }, 300)
    }
  }

  const prevPage = () => {
    if (currentPage > 0 && !flipping) {
      setDirection("prev")
      setFlipping(true)
      playSound()
      setTimeout(() => {
        setCurrentPage((prev) => prev - 1)
        setFlipping(false)
      }, 300)
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto relative px-4">
      {/* Book UI */}
      <div className="relative aspect-[4/3] bg-amber-50 rounded-lg shadow-2xl overflow-hidden border border-amber-200 transform transition-all duration-500 hover:shadow-amber-900/20">
        {/* Book binding */}
        <div className="absolute left-1/2 top-0 bottom-0 w-1 -ml-0.5 bg-amber-200 z-10 shadow-inner"></div>

        {/* Page content */}
        <div className="grid grid-cols-2 h-full">
          {/* Left page */}
          <div className="relative p-4 sm:p-6 md:p-8 bg-amber-50 border-r border-amber-200 flex flex-col">
            <div
              className={cn(
                "absolute inset-0 bg-amber-50 transition-transform duration-300 p-4 sm:p-6 md:p-8 flex flex-col z-10",
                flipping && direction === "prev" ? "animate-page-flip-right" : "",
                flipping && direction === "next" && currentPage > 0 ? "opacity-0" : "opacity-100",
              )}
            >
              {currentPage > 0 && (
                <>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-amber-900 mb-2 sm:mb-4">
                    {pages[currentPage - 1].title}
                  </h3>
                  <p className="text-amber-800 font-serif leading-relaxed text-xs sm:text-sm md:text-base">
                    {pages[currentPage - 1].content}
                  </p>
                  <div className="mt-auto text-right text-amber-700 font-serif text-xs sm:text-sm">{currentPage}</div>
                </>
              )}
            </div>

            {currentPage === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-red-800 mb-2">
                  Comunidad Campesina
                </h2>
                <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-red-800 mb-2">
                  Nuevo Amanecer
                </h2>
                <p className="text-base sm:text-lg md:text-xl font-serif text-amber-900">Nuestra Historia</p>
              </div>
            )}
          </div>

          {/* Right page */}
          <div className="relative p-4 sm:p-6 md:p-8 bg-amber-50 flex flex-col">
            <div
              className={cn(
                "absolute inset-0 bg-amber-50 transition-transform duration-300 p-4 sm:p-6 md:p-8 flex flex-col",
                flipping && direction === "next" ? "animate-page-flip-left" : "",
              )}
            >
              <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-amber-900 mb-2 sm:mb-4">
                {pages[currentPage].title}
              </h3>
              <p className="text-amber-800 font-serif leading-relaxed text-xs sm:text-sm md:text-base">
                {pages[currentPage].content}
              </p>
              <div className="mt-auto text-right text-amber-700 font-serif text-xs sm:text-sm">{currentPage + 1}</div>
            </div>
          </div>
        </div>

        {/* Page turn effect */}
        <div
          className={cn(
            "absolute top-0 right-0 w-8 bottom-0 bg-gradient-to-l from-amber-200/50 to-transparent pointer-events-none",
            currentPage === pages.length - 1 ? "hidden" : "block",
          )}
        ></div>
        <div
          className={cn(
            "absolute top-0 left-0 w-8 bottom-0 bg-gradient-to-r from-amber-200/50 to-transparent pointer-events-none",
            currentPage === 0 ? "hidden" : "block",
          )}
        ></div>
      </div>

      {/* Navigation buttons */}
      <div className="flex justify-between mt-4 sm:mt-6">
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className={cn(
            "flex items-center px-3 py-2 sm:px-4 sm:py-2 rounded-md transition-all duration-300 text-sm sm:text-base",
            currentPage === 0
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-amber-100 text-amber-800 hover:bg-amber-200 hover:scale-105",
          )}
        >
          <ChevronLeft className="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
          Anterior
        </button>

        <div className="text-center">
          <span className="px-3 py-2 sm:px-4 sm:py-2 bg-amber-50 rounded-md text-amber-800 font-medium text-sm sm:text-base">
            {currentPage + 1} de {pages.length}
          </span>
        </div>

        <button
          onClick={nextPage}
          disabled={currentPage === pages.length - 1}
          className={cn(
            "flex items-center px-3 py-2 sm:px-4 sm:py-2 rounded-md transition-all duration-300 text-sm sm:text-base",
            currentPage === pages.length - 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-amber-100 text-amber-800 hover:bg-amber-200 hover:scale-105",
          )}
        >
          Siguiente
          <ChevronRight className="ml-1 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>
    </div>
  )
}
