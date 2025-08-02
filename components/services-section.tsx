"use client"

import { useEffect, useState, useRef } from "react"
import {
  Monitor,
  Smartphone,
  Palette,
  PresentationIcon as PresentationChart,
  Image,
  Video,
  Globe,
  Zap,
} from "lucide-react"

const services = [
  {
    title: "Web design",
    description: "Landing pages, websites, and web applications designed for conversion and user experience.",
    icon: Monitor,
    features: ["Responsive design", "SEO optimized", "Fast loading", "Conversion focused"],
  },
  {
    title: "Mobile design",
    description: "iOS and Android app interfaces that users love, with pixel-perfect attention to detail.",
    icon: Smartphone,
    features: ["Native iOS/Android", "User research", "Prototyping", "Usability testing"],
  },
  {
    title: "Brand identity",
    description: "Logos, brand guidelines, and visual identity systems that make your startup stand out.",
    icon: Palette,
    features: ["Logo design", "Brand guidelines", "Color palettes", "Typography systems"],
  },
  {
    title: "Marketing design",
    description: "Social media graphics, ads, presentations, and marketing materials that convert.",
    icon: Globe,
    features: ["Social media", "Ad creatives", "Email templates", "Print materials"],
  },
  {
    title: "Illustrations",
    description: "Custom illustrations and icons that bring personality and uniqueness to your brand.",
    icon: Image,
    features: ["Custom illustrations", "Icon sets", "Infographics", "Character design"],
  },
  {
    title: "Presentations",
    description: "Investor pitch decks, sales presentations, and corporate materials that impress.",
    icon: PresentationChart,
    features: ["Pitch decks", "Sales presentations", "Corporate templates", "Data visualization"],
  },
  {
    title: "Motion graphics",
    description: "Animated logos, explainer videos, and motion graphics that capture attention.",
    icon: Video,
    features: ["Logo animations", "Explainer videos", "Social media videos", "Micro-interactions"],
  },
  {
    title: "Design systems",
    description: "Comprehensive design systems and component libraries for consistent branding.",
    icon: Zap,
    features: ["Component libraries", "Style guides", "Design tokens", "Documentation"],
  },
]

export default function ServicesSection() {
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
    <section ref={ref} id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-20 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Everything you need,
              <br />
              <span className="text-gray-400">nothing you don't</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From web design to brand identity, we cover all your design needs with consistent quality and fast
              turnaround times.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`bg-white rounded-3xl p-8 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-gray-100 rounded-2xl mb-6 flex items-center justify-center group-hover:bg-gray-900 transition-colors duration-300">
                  <service.icon className="h-8 w-8 text-gray-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
