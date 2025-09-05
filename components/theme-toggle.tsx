"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  // Evitar hidratación incorrecta
  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-9 w-16 rounded-full border border-gray-200 flex items-center justify-center">
        <span className="sr-only">Cambiar tema</span>
      </div>
    )
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative h-9 w-16 rounded-full bg-gray-200 dark:bg-gray-700 p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
      aria-label="Cambiar tema"
    >
      <span className="sr-only">Cambiar tema</span>
      <span
        className={`absolute inset-y-1 left-1 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-lg transition-transform duration-300 ${
          theme === "dark" ? "translate-x-7" : "translate-x-0"
        }`}
      >
        {theme === "dark" ? <Moon className="h-4 w-4 text-gray-800" /> : <Sun className="h-4 w-4 text-yellow-500" />}
      </span>
    </button>
  )
}
