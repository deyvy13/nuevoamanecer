import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface CardWithHoverProps {
  title: string
  description: string
  icon: ReactNode
  className?: string
}

export function CardWithHover({ title, description, icon, className }: CardWithHoverProps) {
  return (
    <div
      className={cn(
        "group relative bg-white rounded-lg overflow-hidden shadow-md border border-gray-100 p-4 sm:p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-red-200",
        className,
      )}
    >
      <div className="absolute -right-10 -top-10 w-24 h-24 bg-red-500/10 rounded-full transition-all duration-300 group-hover:scale-150"></div>
      <div className="relative z-10">
        <div className="bg-red-100 text-red-700 p-2 sm:p-3 rounded-full inline-block mb-3 sm:mb-4 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white group-hover:scale-110 group-hover:rotate-3">
          {icon}
        </div>
        <h3 className="text-lg sm:text-xl font-semibold mb-2 text-black transition-all duration-300 group-hover:text-red-600">
          {title}
        </h3>
        <p className="text-gray-700 text-sm sm:text-base">{description}</p>
      </div>
    </div>
  )
}
