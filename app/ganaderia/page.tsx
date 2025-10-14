import Image from "next/image"
//import { Check } from "lucide-react"

export default function GanaderiaPage() {
  return (
    <div className="container py-12 md:py-16 lg:py-20 px-4 md:px-6">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          División de <span className="text-red-700">Ganadería</span>
        </h1>
        <p className="text-lg text-gray-600">Innovación y sostenibilidad en la producción ganadera</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-4">Ganadería Sostenible</h2>
          <p className="text-gray-700 mb-4">
            Fomentamos actividades que fortalezcan la economía local y protejan el entorno. Nuestro programa de 
            ganadería sostenible impulsa la crianza responsable de animales dentro de la comunidad minera, 
            promoviendo prácticas respetuosas con el ambiente.
          </p>
           <p className="text-gray-700">
            Esta iniciativa, destinada al consumo y comercio interno, favorece la seguridad alimentaria y 
            genera ingresos complementarios para la comunidad minera. Así demostramos que la minería y la 
            producción ganadera pueden convivir en equilibrio, creando valor compartido y bienestar duradero.
          </p>
        </div>
        <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image src="/ganaderia01.jpg" alt="Ganadería sostenible" fill className="object-cover" />
        </div>
      </div>

      <div className="bg-gray-50 rounded-xl p-8 mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center">Actividades</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Cría de Ganado</h3>
            <p className="text-gray-700 mb-4">
              Impulsamos la crianza responsable de animales dentro de la comunidad minera, aplicando 
              buenas prácticas de manejo, alimentación y cuidado sanitario. Esta labor fortalece la 
              economía local y fomenta la sostenibilidad a largo plazo.
            </p>
            {/* <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Ganado bovino de alta calidad</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Razas ovinas seleccionadas</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Producción porcina sostenible</span>
              </li>
            </ul> */}
          </div>
          {/* <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Producción Láctea</h3>
            <p className="text-gray-700 mb-4">
              Producción de leche y derivados lácteos de la más alta calidad, procesados con tecnología de vanguardia.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Leche fresca certificada</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Quesos artesanales</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Yogures y otros derivados</span>
              </li>
            </ul>
          </div> */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Producción Cárnica</h3>
            <p className="text-gray-700 mb-4">
              Llevamos a cabo una producción cárnica orientada al consumo y comercio interno, asegurando 
              calidad, trazabilidad y respeto por el medio ambiente. Con ello promovemos el abastecimiento 
              responsable y el bienestar de las familias de la zona.
            </p>
            {/* <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Cortes premium de res</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Productos porcinos selectos</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Embutidos tradicionales</span>
              </li>
            </ul> */}
          </div>
        </div>
      </div>

      {/* <div className="mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center">Innovación y Tecnología</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-[300px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="Tecnología ganadera"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-gray-700 mb-4">
              En nuestra división de ganadería, la innovación es un pilar fundamental. Implementamos las últimas
              tecnologías para:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
                <span className="text-gray-700">
                  Monitoreo de salud animal en tiempo real mediante sensores avanzados
                </span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
                <span className="text-gray-700">
                  Optimización de dietas mediante análisis de datos y algoritmos especializados
                </span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
                <span className="text-gray-700">Sistemas automatizados de alimentación y ordeño</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
                <span className="text-gray-700">Trazabilidad completa desde la granja hasta el consumidor</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
                <span className="text-gray-700">Implementación de energías renovables en nuestras instalaciones</span>
              </li>
            </ul>
          </div>
        </div>
      </div> */}

      {/* <div className="bg-red-700 text-white rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">¿Interesado en nuestros servicios ganaderos?</h2>
        <p className="mb-6 max-w-2xl mx-auto">
          Contáctanos para conocer más sobre nuestros productos y servicios ganaderos. Ofrecemos soluciones
          personalizadas para cada necesidad.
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
