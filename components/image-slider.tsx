"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageSliderProps {
  images: string[]
}

export function ImageSlider({ images }: ImageSliderProps) {
  const [current, setCurrent] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }, 5000)
    return () => clearInterval(interval)
  }, [images.length])

  const prev = () => {
    setCurrent((curr) => (curr === 0 ? images.length - 1 : curr - 1))
  }

  const next = () => {
    setCurrent((curr) => (curr === images.length - 1 ? 0 : curr + 1))
  }

  return (
    <div
      className={cn(
        "relative w-full max-w-5xl mx-auto h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] rounded-xl overflow-hidden transition-opacity duration-1000",
        isLoaded ? "opacity-100" : "opacity-0",
      )}
    >
      {images.map((image, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-all duration-700 ease-in-out transform",
            current === index
              ? "opacity-100 translate-x-0"
              : index < current
                ? "opacity-0 -translate-x-full"
                : "opacity-0 translate-x-full",
          )}
        >
          <Image src={image || "/placeholder.svg"} alt={`Slide ${index + 1}`} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
            <div className="text-white p-4 sm:p-6 w-full">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">Proyecto {index + 1}</h3>
              <p className="text-xs sm:text-sm md:text-base">
                Descripción breve del proyecto destacando sus características principales.
              </p>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prev}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/50 transition-all duration-300 hover:scale-110"
        aria-label="Imagen anterior"
      >
        <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
      </button>

      <button
        onClick={next}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-white/50 transition-all duration-300 hover:scale-110"
        aria-label="Imagen siguiente"
      >
        <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
      </button>

      <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={cn(
              "w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300",
              current === index ? "bg-white w-4 sm:w-6" : "bg-white/50 hover:bg-white/80",
            )}
            aria-label={`Ir a imagen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
