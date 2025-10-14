import Link from "next/link"
//import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container py-8 sm:py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-10">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Comunidad Campesina Nuevo Amanecer</h3>
            <p className="mb-4 text-sm sm:text-base">
             Liderando el desarrollo sostenible con compromiso y visión de futuro.
            </p>
            <div className="flex justify-center">
              <img
                src="/logo-icon-comunidad-campesina-nuevo-amanecer.png"
                alt="Logo Comunidad Campesina Nuevo Amanecer"
                className="w-20 sm:w-28"
              />
            </div>
            {/* <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-white">
                <Facebook className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <Instagram className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div> */}
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Enlaces</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/nosotros" className="hover:text-red-500 transition-colors text-sm sm:text-base">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/directiva" className="hover:text-red-500 transition-colors text-sm sm:text-base">
                  Directiva
                </Link>
              </li>
              <li>
                <Link href="/ganaderia" className="hover:text-red-500 transition-colors text-sm sm:text-base">
                  Ganadería
                </Link>
              </li>
              <li>
                <Link href="/mineria" className="hover:text-red-500 transition-colors text-sm sm:text-base">
                  Minería
                </Link>
              </li>
              <li>
                <Link href="/agricultura" className="hover:text-red-500 transition-colors text-sm sm:text-base">
                  Agricultura
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-red-500 mt-0.5" />
                <span className="text-sm sm:text-base">Curaubamba, Parcoy – Pataz, La Libertad, Perú</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-red-500" />
                <span className="text-sm sm:text-base">com.campesinanuevoamanecer@gmail.com</span>
              </li>
              {/*<li className="flex items-center">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-red-500" />
                <span className="text-sm sm:text-base">+123 456 7890</span>
              </li>*/}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 sm:mt-10 pt-4 sm:pt-6 text-center text-xs sm:text-sm">
          <p>&copy; {new Date().getFullYear()} Comunidad Campesina Nuevo Amanecer. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
