"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface TimelineEvent {
  year: string
  title: string
  description: string
  icon: React.ReactNode
}

interface TimelineProps {
  events: TimelineEvent[]
}

export function Timeline({ events }: TimelineProps) {
  const [visibleEvents, setVisibleEvents] = useState<boolean[]>(new Array(events.length).fill(false))
  const eventRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = eventRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleEvents((prev) => {
              const newVisible = [...prev]
              newVisible[index] = true
              return newVisible
            })
          }
        },
        { threshold: 0.3 },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [events.length])

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Línea central */}
      <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-red-200 transform sm:-translate-x-1/2"></div>

      <div className="space-y-8 sm:space-y-12">
        {events.map((event, index) => (
          <div
            key={index}
            ref={(el) => (eventRefs.current[index] = el)}
            className={cn(
              "relative flex items-center transition-all duration-700 transform",
              visibleEvents[index] ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
              index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse",
            )}
          >
            {/* Contenido */}
            <div
              className={cn("flex-1 ml-12 sm:ml-0", index % 2 === 0 ? "sm:pr-8 sm:text-right" : "sm:pl-8 sm:text-left")}
            >
              <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-red-100 p-2 rounded-full text-red-700">{event.icon}</div>
                  <span className="text-2xl sm:text-3xl font-bold text-red-700">{event.year}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-black">{event.title}</h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">{event.description}</p>
              </div>
            </div>

            {/* Punto en la línea */}
            <div className="absolute left-4 sm:left-1/2 w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-lg transform sm:-translate-x-1/2 z-10">
              <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
