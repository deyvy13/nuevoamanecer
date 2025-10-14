"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Menu, X, Settings } from "lucide-react"
import { useAdmin } from "@/components/admin/admin-provider"

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },  
  { href: "/mineria", label: "Minería" },
  { href: "/ganaderia", label: "Ganadería" },
  { href: "/agricultura", label: "Agricultura" },
  { href: "/directiva", label: "Directiva" },
  { href: "/contacto", label: "Contacto" },
]

export function MainNav() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const { isAuthenticated, logout, openAdminPanel } = useAdmin()

  React.useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [scrolled])

  const isHomePage = pathname === "/"

  return (
    <header
      className={cn(
        "z-50 w-full transition-all duration-300",
        mobileMenuOpen
          ? "fixed top-0 left-0 right-0 bg-white shadow-md border-b border-gray-200"
          : isHomePage
          ? cn(
              "fixed top-0 left-0 right-0",
              scrolled
                ? "bg-white/95 shadow-md backdrop-blur-sm border-b border-gray-200"
                : "bg-transparent",
            )
          : "sticky top-0 bg-white shadow-md border-b border-gray-200",
      )}
    >
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center space-x-2 group">
          <span
            className={cn(
              "text-lg sm:text-xl md:text-2xl font-bold transition-all duration-300 group-hover:scale-105",
              isHomePage && !scrolled && !mobileMenuOpen ? "text-white" : "text-red-700",
            )}
          >
            <span className="hidden sm:inline">Comunidad Campesina</span>
            <span className="sm:hidden">CC</span> Nuevo Amanecer
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-all duration-300 hover:text-red-500 relative",
                  pathname === item.href ? "font-semibold text-red-700" : "",
                  isHomePage && !scrolled ? "text-white" : "text-gray-700",
                  "after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-red-500 after:transition-all after:duration-300 hover:after:w-full",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {isAuthenticated && (
            <div className="flex items-center gap-2">
              <button
                onClick={openAdminPanel}
                className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors"
                title="Panel de Administración"
              >
                <Settings className="h-4 w-4" />
              </button>
              <button
                onClick={logout}
                className="text-sm px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300 transition-colors"
              >
                Cerrar Sesión
              </button>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center gap-2">
          {isAuthenticated && (
            <button
              onClick={openAdminPanel}
              className="p-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors"
              title="Panel de Administración"
            >
              <Settings className="h-3 w-3" />
            </button>
          )}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? (
              <X
                className={cn(
                  "h-6 w-6 transition-colors duration-300",
                  isHomePage && !scrolled ? "text-white" : "text-gray-700",
                )}
              />
            ) : (
              <Menu
                className={cn(
                  "h-6 w-6 transition-colors duration-300",
                  isHomePage && !scrolled ? "text-white" : "text-gray-700",
                )}
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-50 bg-white">
            <div className="fixed top-0 right-0 p-4">
              <button onClick={() => setMobileMenuOpen(false)} className="text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex flex-col items-center justify-center h-full gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium transition-all duration-300 hover:text-red-500 hover:scale-110",
                    pathname === item.href ? "text-red-700 font-semibold" : "text-gray-700",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              {isAuthenticated && (
                <div className="flex flex-col items-center gap-4 mt-8">
                  <button
                    onClick={() => {
                      openAdminPanel()
                      setMobileMenuOpen(false)
                    }}
                    className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 transition-colors"
                  >
                    Panel de Administración
                  </button>
                  <button
                    onClick={() => {
                      logout()
                      setMobileMenuOpen(false)
                    }}
                    className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 transition-colors"
                  >
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
