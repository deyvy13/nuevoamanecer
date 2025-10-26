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
      nombre: "Elvis Marcos Moreno Murga",
      cargo: "Presidente",
      bio: "Es la máxima autoridad de la comunidad. Representa legalmente a la organización, convoca y dirige las asambleas, coordina actividades y vela por el cumplimiento de los acuerdos.",
    },
    {
      nombre: "Faustino Moreno Ruiz",
      cargo: "Vicepresidente",
      bio: "Apoya al presidente en sus funciones y lo reemplaza en caso de ausencia. También puede encargarse de coordinar comisiones o tareas específicas.",
    },
    {
      nombre: "Luis Alberto Contreras Soplas",
      cargo: "Secretario",
      bio: "Se encarga de redactar las actas de las reuniones, es responsable del libro de actas y del libro de padrones; lleva los registros oficiales, conserva la documentación y garantiza la comunicación interna de la comunidad.",
    },
    {
      nombre: "Royser Calderón Romero",
      cargo: "Tesorero",
      bio: "Administra los recursos económicos de la comunidad. Lleva la contabilidad, cobra cuotas, realiza pagos autorizados y presenta informes financieros.",
    },
    {
      nombre: "Carlos Honores Cruz Ruiz",
      cargo: "Fiscal",
      bio: "Supervisa y controla que los acuerdos, normas y recursos se manejen de forma correcta y transparente. Actúa como órgano de control interno.",
    },
    {
      nombre: "Digmna Luz Contreras Ruiz",
      cargo: "Vocal",
      bio: "Participa en las sesiones de la directiva con voz y voto. Puede asumir funciones de apoyo o encargarse de tareas especiales que se le asignen.",
    },
    {
      nombre: "Geiner Eladio Vigo Mendoza",
      cargo: "Vocal",
      bio: "Participa en las sesiones de la directiva con voz y voto. Puede asumir funciones de apoyo o encargarse de tareas especiales que se le asignen.",
    },
    {
      nombre: "Maria Trinidad Ávila",
      cargo: "Vocal",
      bio: "Participa en las sesiones de la directiva con voz y voto. Puede asumir funciones de apoyo o encargarse de tareas especiales que se le asignen.",
    },
    {
      nombre: "Laura Acelita Cruz Mendoza",
      cargo: "Vocal",
      bio: "Participa en las sesiones de la directiva con voz y voto. Puede asumir funciones de apoyo o encargarse de tareas especiales que se le asignen.",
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
