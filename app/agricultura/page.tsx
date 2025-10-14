import Image from "next/image"
import { Check, Leaf } from "lucide-react"

export default function AgriculturaPage() {
  return (
    <div className="container py-12 md:py-16 lg:py-20 px-4 md:px-6">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          División de <span className="text-red-700">Agricultura</span>
        </h1>
        <p className="text-lg text-gray-600">Cultivando el futuro con prácticas sostenibles e innovación agrícola</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-4">Agricultura Sostenible</h2>
          <p className="text-gray-700 mb-4">
            Nuestra división agrícola se dedica al cultivo de diversos productos utilizando métodos que respetan el
            medio ambiente y conservan los recursos naturales. Implementamos prácticas agrícolas sostenibles que
            garantizan la calidad de nuestros productos y la salud de los ecosistemas.
          </p>
          <p className="text-gray-700">
           Estas actividades están orientadas principalmente al consumo y la sostenibilidad interna de nuestra comunidad, fortaleciendo su autosuficiencia y bienestar.
          </p>
        </div>
        <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image
            src="/agricultura0.jpg"
            alt="Agricultura sostenible"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* <div className="bg-gray-50 rounded-xl p-8 mb-16">
        <h2 className="text-2xl font-bold mb-6 text-center">Nuestros Cultivos</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Cereales</h3>
            <p className="text-gray-700 mb-4">
              Producción de cereales de alta calidad utilizando técnicas de cultivo sostenibles.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Trigo de variedades seleccionadas</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Maíz de alto rendimiento</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Arroz cultivado con bajo impacto</span>
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Frutas y Hortalizas</h3>
            <p className="text-gray-700 mb-4">
              Cultivo de frutas y hortalizas frescas con métodos que preservan su sabor y valor nutricional.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Frutas de temporada</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Hortalizas orgánicas</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Cultivos hidropónicos</span>
              </li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-red-700">Cultivos Especializados</h3>
            <p className="text-gray-700 mb-4">
              Producción de cultivos de alto valor con técnicas específicas para maximizar su calidad.
            </p>
            <ul className="space-y-2">
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Café de especialidad</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Cacao fino de aroma</span>
              </li>
              <li className="flex items-start">
                <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5" />
                <span className="text-gray-700">Hierbas aromáticas</span>
              </li>
            </ul>
          </div>
        </div>
      </div> */}

      <div className="mb-16">
        <h2 className="text-2xl font-bold mb-8 text-center">Cultivos más destacados</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="bg-red-100 p-3 rounded-full mb-4">
              <Leaf className="h-8 w-8 text-red-700" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Siembra de papas</h3>
            {/* <p className="text-gray-700">
              Implementamos prácticas que no solo mantienen, sino que mejoran la salud del suelo, aumentando la
              biodiversidad y capturando carbono.
            </p> */}
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="bg-red-100 p-3 rounded-full mb-4">
              <Leaf className="h-8 w-8 text-red-700" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Siembra de maíz</h3>
            {/* <p className="text-gray-700">
              Utilizamos sistemas de riego por goteo y otras tecnologías para optimizar el uso del agua y reducir el
              desperdicio.
            </p> */}
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col items-center text-center">
            <div className="bg-red-100 p-3 rounded-full mb-4">
              <Leaf className="h-8 w-8 text-red-700" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Siembra de habas</h3>
            {/* <p className="text-gray-700">
              Reducimos el uso de pesticidas químicos mediante el empleo de enemigos naturales de las plagas y otras
              técnicas ecológicas.
            </p> */}
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image src="/agricultura1.jpg" alt="Tecnología agrícola" fill className="object-cover" />
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Método</h2>
          <p className="text-gray-700 mb-4">
            Se realizan riegos a gradiente mediante un canal madre que distribuye el agua de manera equitativa y controlada hacia los terrenos de cada comunero. Este sistema permite un uso eficiente del recurso hídrico, asegurando que cada parcela reciba la cantidad necesaria para el óptimo desarrollo de los cultivos y contribuyendo así a la sostenibilidad de nuestra producción agrícola.
          </p>
          {/* <ul className="space-y-3">
            <li className="flex items-start">
              <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
              <span className="text-gray-700">Drones y sensores para monitoreo de cultivos</span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
              <span className="text-gray-700">Sistemas de información geográfica para mapeo de suelos</span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
              <span className="text-gray-700">Aplicación variable de insumos según necesidades específicas</span>
            </li>
            <li className="flex items-start">
              <Check className="h-5 w-5 text-red-700 mr-2 mt-0.5" />
              <span className="text-gray-700">Análisis de datos para optimizar la producción</span>
            </li>
          </ul> */}
        </div>
      </div>

      {/* <div className="bg-red-700 text-white rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">¿Interesado en nuestros productos agrícolas?</h2>
        <p className="mb-6 max-w-2xl mx-auto">
          Contáctanos para conocer más sobre nuestros cultivos y cómo podemos satisfacer tus necesidades con productos
          de la más alta calidad.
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
