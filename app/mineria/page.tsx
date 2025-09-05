import Image from "next/image"
import { Check, Shield } from "lucide-react"

export default function MineriaPage() {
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
            Nuestra división de minería se especializa en la extracción y procesamiento de minerales utilizando métodos
            que minimizan el impacto ambiental. Nos comprometemos con prácticas mineras responsables que respetan el
            entorno natural y las comunidades locales.
          </p>
          <p className="text-gray-700">
            Implementamos tecnologías avanzadas para optimizar la eficiencia de nuestras operaciones mientras reducimos
            nuestra huella ecológica, estableciendo nuevos estándares en la industria minera.
          </p>
        </div>
        <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image src="/placeholder.svg?height=400&width=600" alt="Minería responsable" fill className="object-cover" />
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-8 mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center">Nuestros Servicios</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Exploración Minera</h3>
            <p className="text-gray-700 mb-4">
              Utilizamos tecnologías avanzadas para identificar y evaluar yacimientos minerales con precisión.
            </p>
            <ul className="space-y-2">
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
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Extracción Sostenible</h3>
            <p className="text-gray-700 mb-4">
              Operaciones mineras que priorizan la seguridad y minimizan el impacto ambiental.
            </p>
            <ul className="space-y-2">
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
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Procesamiento de Minerales</h3>
            <p className="text-gray-700 mb-4">Transformación eficiente de minerales en productos de alto valor.</p>
            <ul className="space-y-2">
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
            </ul>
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
              Implementamos sistemas de gestión ambiental que van más allá de los requisitos regulatorios, protegiendo
              ecosistemas y biodiversidad.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="bg-red-100 p-3 rounded-full mb-4">
              <Shield className="h-8 w-8 text-red-700" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Rehabilitación de Tierras</h3>
            <p className="text-gray-700">
              Nos comprometemos a restaurar las áreas mineras una vez finalizadas las operaciones, devolviendo la tierra
              a su estado natural o mejorándola.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="bg-red-100 p-3 rounded-full mb-4">
              <Shield className="h-8 w-8 text-red-700" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Desarrollo Comunitario</h3>
            <p className="text-gray-700">
              Trabajamos estrechamente con las comunidades locales, generando empleo y apoyando iniciativas de
              desarrollo social y económico.
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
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
      </div>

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
