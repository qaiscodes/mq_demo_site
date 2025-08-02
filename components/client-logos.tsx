"use client"

import { useEffect, useState, useRef } from "react"

const clients = [
  { name: "Stripe", logo: "/placeholder.svg?height=40&width=120&text=Stripe" },
  { name: "Notion", logo: "/placeholder.svg?height=40&width=120&text=Notion" },
  { name: "Figma", logo: "/placeholder.svg?height=40&width=120&text=Figma" },
  { name: "Slack", logo: "/placeholder.svg?height=40&width=120&text=Slack" },
  { name: "Discord", logo: "/placeholder.svg?height=40&width=120&text=Discord" },
  { name: "Linear", logo: "/placeholder.svg?height=40&width=120&text=Linear" },
]

export default function ClientLogos() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-16 bg-white border-y border-gray-100">
      <div className="container mx-auto px-6">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Trusted by 100+ startups</p>
        </div>

        <div
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
            >
              <img src={client.logo || "/placeholder.svg"} alt={client.name} className="h-8 w-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
