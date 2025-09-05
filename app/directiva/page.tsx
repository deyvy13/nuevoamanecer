"use client"

import { useState, useEffect } from "react"
import { Linkedin, Mail } from "lucide-react"
import { cn } from "@/lib/utils"

export default function DirectivaPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const directivos = [
    {
      nombre: "Carlos Rodríguez",
      cargo: "Director General",
      bio: "Con más de 25 años de experiencia en el sector, Carlos ha liderado la transformación de la empresa hacia un modelo más sostenible e innovador.",
    },
    {
      nombre: "Ana Martínez",
      cargo: "Directora de Operaciones",
      bio: "Especialista en optimización de procesos y gestión de recursos, Ana ha implementado sistemas que han mejorado significativamente la eficiencia operativa.",
    },
    {
      nombre: "Miguel Sánchez",
      cargo: "Director de Ganadería",
      bio: "Veterinario de formación, Miguel ha revolucionado nuestras prácticas ganaderas implementando métodos sostenibles y de bienestar animal.",
    },
    {
      nombre: "Laura Gómez",
      cargo: "Directora de Minería",
      bio: "Ingeniera de minas con un enfoque en prácticas sostenibles, Laura lidera nuestras operaciones mineras con un compromiso con el medio ambiente.",
    },
    {
      nombre: "Javier López",
      cargo: "Director de Agricultura",
      bio: "Agrónomo especializado en cultivos sostenibles, Javier ha implementado técnicas innovadoras que han aumentado la productividad mientras reducen el impacto ambiental.",
    },
    {
      nombre: "Elena Torres",
      cargo: "Directora Financiera",
      bio: "Con una sólida formación en finanzas y economía, Elena ha asegurado la estabilidad financiera de la empresa mientras impulsa inversiones estratégicas.",
    },
  ]

  return (
    <div className="min-h-screen pt-16">
      <div className="container py-8 sm:py-12 md:py-16 lg:py-20 px-4 md:px-6">
        <div
          className={cn(
            "max-w-3xl mx-auto mb-8 sm:mb-12 text-center transition-all duration-1000 transform",
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
          )}
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-black">
            Nuestra <span className="text-red-700">Directiva</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Conoce al equipo de profesionales que lidera nuestra empresa hacia el éxito
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {directivos.map((directivo, index) => (
            <div
              key={index}
              className={cn(
                "bg-white rounded-lg overflow-hidden shadow-md border border-gray-100 transition-all duration-700 hover:shadow-lg hover:-translate-y-1",
                isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="p-4 sm:p-6">
                {/* <div className="w-20 h-20 sm:w-24 sm:h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl sm:text-3xl font-bold text-red-700">
                    {directivo.nombre
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div> */}
                <h3 className="text-lg sm:text-xl font-bold mb-1 text-center text-black">{directivo.nombre}</h3>
                <p className="text-red-700 font-medium mb-3 text-center text-sm sm:text-base">{directivo.cargo}</p>
                <p className="text-gray-700 mb-4 text-sm sm:text-base leading-relaxed">{directivo.bio}</p>
                {/* Redes sociales de cada miembro de la directiva
                <div className="flex justify-center space-x-3">
                  <a href="#" className="text-gray-500 hover:text-red-700 transition-colors">
                    <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                  <a href="#" className="text-gray-500 hover:text-red-700 transition-colors">
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="sr-only">Email</span>
                  </a>
                </div>
                */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
