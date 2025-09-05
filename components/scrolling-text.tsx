import { cn } from "@/lib/utils"

interface ScrollingTextProps {
  text: string
  className?: string
}

export function ScrollingText({ text, className }: ScrollingTextProps) {
  return (
    <div className={cn("bg-red-700 text-white py-3 sm:py-4 overflow-hidden", className)}>
      <div className="animate-scroll whitespace-nowrap text-sm sm:text-lg font-medium">
        <span className="inline-block">{text}</span>
        <span className="inline-block px-4 sm:px-8">•</span>
        <span className="inline-block">{text}</span>
        <span className="inline-block px-4 sm:px-8">•</span>
      </div>
    </div>
  )
}
