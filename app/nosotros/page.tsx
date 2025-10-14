"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Award, Leaf, Lightbulb, Rocket, Shield, Users, CheckCircle } from "lucide-react"
import { CardWithHover } from "@/components/card-with-hover"
import { Timeline } from "@/components/timeline"
import { cn } from "@/lib/utils"

export default function NosotrosPage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    setIsLoaded(true)

    const handleScroll = () => {
      const sections = document.querySelectorAll("section")
      let currentSection = 0

      sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= window.innerHeight / 2) {
          currentSection = index
        }
      })

      setActiveSection(currentSection)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const values = [
    {
      title: "Integridad",
      description: "Actuamos con honestidad y transparencia en todas nuestras operaciones.",
      icon: <Shield className="h-6 w-6" />,
    },
    {
      title: "Innovación",
      description: "Buscamos constantemente nuevas formas de mejorar y crecer.",
      icon: <Lightbulb className="h-6 w-6" />,
    },
    {
      title: "Sostenibilidad",
      description: "Nos comprometemos con prácticas responsables con el medio ambiente.",
      icon: <Leaf className="h-6 w-6" />,
    },
    {
      title: "Excelencia",
      description: "Nos esforzamos por alcanzar los más altos estándares en todo lo que hacemos.",
      icon: <Award className="h-6 w-6" />,
    },
    {
      title: "Compromiso",
      description: "Estamos comprometidos con nuestros clientes, empleados y comuneros.",
      icon: <Users className="h-6 w-6" />,
    },
    {
      title: "Visión de futuro",
      description: "Trabajamos hoy pensando en las generaciones del mañana.",
      icon: <Rocket className="h-6 w-6" />,
    },
  ]

  const timelineEvents = [
    {
      year: "1985",
      title: "Fundación",
      description: "Inicio de la Comunidad Campesina Nuevo Amanecer como una pequeña cooperativa agrícola.",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    {
      year: "1992",
      title: "Primera Expansión",
      description: "Ampliación de terrenos y diversificación hacia la ganadería sostenible.",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    {
      year: "2000",
      title: "Certificación Orgánica",
      description: "Obtención de certificaciones orgánicas para nuestros productos agrícolas.",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    {
      year: "2008",
      title: "Innovación Tecnológica",
      description: "Implementación de tecnologías modernas en agricultura de precisión.",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    {
      year: "2015",
      title: "Expansión Minera",
      description: "Inicio de operaciones mineras responsables con enfoque en sostenibilidad.",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    {
      year: "2020",
      title: "Reconocimiento Internacional",
      description: "Premio a la excelencia en prácticas sostenibles y desarrollo comunitario.",
      icon: <CheckCircle className="h-6 w-6" />,
    },
    {
      year: "2025",
      title: "Futuro Sostenible",
      description: "Continuamos liderando el desarrollo sostenible en todos nuestros sectores.",
      icon: <CheckCircle className="h-6 w-6" />,
    },
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Indicador de progreso */}
      <div className="fixed top-20 right-4 z-40 hidden lg:block">
        <div className="flex flex-col items-center space-y-4">
          {[0, 1, 2].map((index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSection === index ? "bg-red-600 w-5 h-5" : "bg-gray-300 hover:bg-gray-400"
              }`}
              onClick={() => {
                const section = document.querySelectorAll("section")[index]
                if (section) {
                  window.scrollTo({
                    top: section.offsetTop - 80,
                    behavior: "smooth",
                  })
                }
              }}
              aria-label={`Ir a sección ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <section className="py-8 sm:py-12 md:py-16 lg:py-24">
        <div className="container px-4">
          <div
            className={cn(
              "max-w-3xl mx-auto mb-8 sm:mb-12 text-center transition-all duration-1000 transform",
              isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
            )}
          >
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-black">
              Sobre <span className="text-red-700">Nosotros</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Conoce nuestra historia, misión, visión y valores que nos definen
            </p>
          </div>

          <div
            className={cn(
              "grid md:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-16 transition-all duration-1000 transform",
              isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
              "delay-300",
            )}
          >
            <div className="group order-2 md:order-1">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 transition-all duration-300 group-hover:text-red-600 text-black">
                Nuestra Historia
              </h2>
              <p className="text-gray-700 mb-4 text-sm sm:text-base transition-all duration-300 group-hover:translate-x-1">
                Desde los inicios de los hacendados, y a través de la reforma agraria, se conformaron los primeros grupos campesinos que con el tiempo dieron lugar a las comunidades campesinas. Nuestra comunidad quedó oficialmente constituida en el año 2005, marcando un hito en la organización y en la búsqueda de un desarrollo sostenible.
              </p>
              <p className="text-gray-700 text-sm sm:text-base transition-all duration-300 group-hover:translate-x-1">
                A lo largo de estos años, hemos fortalecido nuestras actividades productivas, integrando tanto la minería artesanal como la ganadería sostenible, siempre con un enfoque responsable y comprometido con el bienestar común. Hoy trabajamos unidos para generar oportunidades que fortalezcan la economía local, impulsen proyectos internos y mejoren la infraestructura de nuestro entorno.
              </p>
            </div>
            <div className="relative h-[250px] sm:h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg group order-1 md:order-2">
              <Image
                src="/fondo-nuevo-amanecer.jpg?height=400&width=600"
                alt="Historia de la empresa"
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <p className="font-medium text-sm sm:text-base"></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      {/* <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-gray-50">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-black">
              Nuestra <span className="text-red-700">Trayectoria</span>
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Un recorrido por los momentos más importantes de nuestra historia
            </p>
          </div>
          <Timeline events={timelineEvents} />
        </div>
      </section> */}

      <section className="py-8 sm:py-12 md:py-16 lg:py-24 bg-gray-50">
        <div className="container px-4">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-16 md:order-reverse">
            <div className="md:order-last">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 text-left relative overflow-hidden group text-black">
                <span className="relative z-10 group-hover:text-red-700 transition-all duration-300">
                  Misión y Visión
                </span>
                <span className="absolute left-0 bottom-0 w-0 h-1 bg-red-500 group-hover:w-full transition-all duration-700"></span>
              </h2>
              <div className="mb-6 hover:shadow-lg hover:shadow-red-500/5 rounded-lg p-4 transition-all duration-300">
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-red-700">Misión</h3>
                <p className="text-gray-700 text-sm sm:text-base">
                  Impulsar el desarrollo sostenible de nuestra comunidad, fortaleciendo la minería artesanal, la agricultura y la ganadería responsable para el bienestar común.
                </p>
              </div>
              <div className="hover:shadow-lg hover:shadow-red-500/5 rounded-lg p-4 transition-all duration-300">
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-red-700">Visión</h3>
                <p className="text-gray-700 text-sm sm:text-base">
                  Ser una comunidad unida y sostenible, referente en tradición, organización y progreso para nuestras futuras generaciones.
                </p>
              </div>
            </div>
            <div className="relative h-[250px] sm:h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg md:order-first group">
              <Image
                src="/proyectos01.jpg?height=400&width=600"
                alt="Misión y visión"
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 md:py-16 lg:py-24">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold mb-6 inline-block relative text-black">
              Nuestros Valores
              <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></div>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {values.map((value, index) => (
                <CardWithHover key={index} title={value.title} description={value.description} icon={value.icon} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
