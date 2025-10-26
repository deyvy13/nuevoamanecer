"use client"
import { useState, useEffect } from "react"
import Image from "next/image"
import { Check, Shield } from "lucide-react"

export default function MineriaPage() {
  const images = ["/mineria01.jpg?height=400&width=600", "/mina02.jpg?height=400&width=600"]
  const [currentIndex, setCurrentIndex] = useState(0)

  // Cambio automático cada 7 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, 7000)
    return () => clearInterval(interval)
  }, [images.length])

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % images.length)
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)

  return (
    <div className="container py-12 md:py-16 lg:py-20 px-4 md:px-6">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          División de <span className="text-red-700">Minería</span>
        </h1>
        <p className="text-lg text-gray-600">
          Extracción responsable y procesamiento de minerales con tecnología de vanguardia
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-4">Minería Responsable</h2>
          <p className="text-gray-700 mb-4">
            La minería artesanal ha evolucionado de prácticas rudimentarias a métodos organizados y sostenibles,
            consolidando al oro como principal recurso y motor económico de nuestra comunidad. Su extracción
            responsable no solo genera oportunidades, sino que también permite financiar proyectos e infraestructura
            que fortalecen el bienestar colectivo. Gracias al compromiso de los mineros y al manejo cuidadoso de los
            recursos, hemos consolidado un modelo de desarrollo que integra tradición, progreso y respeto por el medio
            ambiente.
          </p>
        </div>

        {/* 🔻 SLIDER DE IMÁGENES 🔻 */}
        <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image
            key={currentIndex}
            src={images[currentIndex]}
            alt="Minería responsable"
            fill
            className="object-cover transition-opacity duration-700 ease-in-out"
          />

          {/* Botones de navegación */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-2 rounded-full shadow"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-gray-800 p-2 rounded-full shadow"
          >
            ›
          </button>

          {/* Indicadores inferiores */}
          <div className="absolute bottom-3 left-0 right-0 flex justify-center space-x-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full ${
                  idx === currentIndex ? "bg-red-700" : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        </div>
        {/* 🔺 FIN DEL SLIDER 🔺 */}
      </div>

      <div className="bg-gray-50 rounded-xl p-8 mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center">Procesos Mineros</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Exploración Minera</h3>
            <p className="text-gray-700 mb-4">
              Realizamos cateos y estudios topográficos con métodos modernos que optimizan la búsqueda de vetas y
              minimizan el impacto ambiental, garantizando una planificación responsable antes de cada extracción.
            </p>
            {/* <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Estudios geológicos detallados</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Análisis geofísicos avanzados</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Evaluación de recursos</span>
              </li>
            </ul> */}
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Explotación Minera</h3>
            <p className="text-gray-700 mb-4">
              Con base en la exploración previa, extraemos minerales con equipos adecuados y personal capacitado,
              priorizando la seguridad, la eficiencia y prácticas sostenibles que protegen nuestro entorno.
            </p>
            {/* <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Minería subterránea segura</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Operaciones a cielo abierto optimizadas</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Técnicas de bajo impacto</span>
              </li>
            </ul> */}
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Comercialización de Minerales</h3>
            <p className="text-gray-700 mb-4">
              Una vez realizado el anterior proceso, nuestra comunidad realiza la venta directa a los titulares de las
              concesiones interesadas.
            </p>
            {/* <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Trituración y molienda avanzada</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Separación y concentración</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Refinación de metales</span>
              </li>
            </ul> */}
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-8 text-center">Compromiso con la Sostenibilidad</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="bg-red-100 p-3 rounded-full mb-4">
              <Shield className="h-8 w-8 text-red-700" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Protección Ambiental</h3>
            <p className="text-gray-700">
              Realizamos una minería sostenible y eficiente, comprometidos con la reducción del impacto ambiental y el
              respeto por la flora y fauna local.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="bg-red-100 p-3 rounded-full mb-4">
              <Shield className="h-8 w-8 text-red-700" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Rehabilitación de Tierras</h3>
            <p className="text-gray-700">
              Restauramos las áreas mineras una vez finalizadas las operaciones, devolviendo la tierra a su estado
              natural o mejorándola, además de limpiar cualquier residuo.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="bg-red-100 p-3 rounded-full mb-4">
              <Shield className="h-8 w-8 text-red-700" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Desarrollo Comunitario</h3>
            <p className="text-gray-700">
              Brindamos una mejor calidad de vida a nuestros comuneros mediante la generación de empleo, el desarrollo
              de infraestructura y la mejora continua de nuestra comunidad.
            </p>
          </div>
        </div>
      </div>

      {/* <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image src="/placeholder.svg?height=400&width=600" alt="Tecnología minera" fill className="object-cover" />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Tecnología e Innovación</h2>
          <p className="text-gray-700 mb-4">
            Nuestra división minera está a la vanguardia de la innovación tecnológica en el sector. Invertimos
            continuamente en investigación y desarrollo para mejorar nuestros procesos y reducir nuestro impacto
            ambiental.
          </p>
          <ul className="space-y-3">
            <li className="flex items-start">
              <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
              <span className="text-gray-700">Automatización de operaciones con equipos de última generación</span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
              <span className="text-gray-700">Sistemas de monitoreo ambiental en tiempo real</span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
              <span className="text-gray-700">Tecnologías de reducción de emisiones y consumo de agua</span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
              <span className="text-gray-700">Análisis de datos para optimizar la eficiencia operativa</span>
            </li>
          </ul>
        </div>
      </div> */}

      {/* <div className="bg-red-700 text-white rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">¿Interesado en nuestros servicios mineros?</h2>
        <p className="mb-6 max-w-2xl mx-auto">
          Contáctanos para conocer más sobre nuestras operaciones mineras y cómo podemos colaborar en proyectos
          sostenibles.
        </p>
        <a
          href="/contacto"
          className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-base font-medium text-red-700 shadow-sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-700"
        >
          Contactar ahora
        </a>
      </div> */}
    </div>
  )
}
