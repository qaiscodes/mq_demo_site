"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const portfolioItems = [
  {
    title: "TechFlow Dashboard",
    category: "Web Design",
    image: "/placeholder.svg?height=400&width=600&text=TechFlow+Dashboard",
    description: "Complete dashboard redesign for a SaaS platform",
  },
  {
    title: "GrowthLab Mobile App",
    category: "Mobile Design",
    image: "/placeholder.svg?height=400&width=600&text=GrowthLab+Mobile",
    description: "iOS and Android app design for analytics platform",
  },
  {
    title: "StartupX Brand Identity",
    category: "Branding",
    image: "/placeholder.svg?height=400&width=600&text=StartupX+Brand",
    description: "Complete brand identity and logo design",
  },
  {
    title: "InnovateCo Landing Page",
    category: "Web Design",
    image: "/placeholder.svg?height=400&width=600&text=InnovateCo+Landing",
    description: "High-converting landing page design",
  },
  {
    title: "DataViz Illustrations",
    category: "Illustrations",
    image: "/placeholder.svg?height=400&width=600&text=DataViz+Illustrations",
    description: "Custom illustrations for data visualization",
  },
  {
    title: "CloudTech Pitch Deck",
    category: "Presentations",
    image: "/placeholder.svg?height=400&width=600&text=CloudTech+Pitch",
    description: "Investor pitch deck that raised $2M",
  },
]

export default function PortfolioSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const ref = useRef<HTMLElement>(null)

  const categories = ["All", "Web Design", "Mobile Design", "Branding", "Illustrations", "Presentations"]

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

  const filteredItems =
    selectedCategory === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === selectedCategory)

  return (
    <section ref={ref} id="portfolio" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Recent work
              <br />
              <span className="text-gray-400">we're proud of</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From early-stage startups to Series A companies, see how we've helped businesses scale their design
              operations.
            </p>
          </div>

          {/* Category Filter */}
          <div
            className={`flex flex-wrap justify-center gap-4 mb-16 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category ? "bg-gray-900 text-white" : "bg-white text-gray-600 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={index}
                className={`group cursor-pointer transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-white rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                      <ExternalLink className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-gray-500 mb-2">{item.category}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-4 text-lg rounded-full bg-transparent"
            >
              View all work
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
