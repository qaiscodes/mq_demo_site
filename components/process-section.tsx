"use client"

import { useEffect, useState, useRef } from "react"

const steps = [
  {
    number: "01",
    title: "Subscribe",
    description: "Choose your plan and get instant access to your design dashboard.",
  },
  {
    number: "02",
    title: "Request",
    description: "Submit your design requests with as much detail as you'd like.",
  },
  {
    number: "03",
    title: "Receive",
    description: "Get your designs back in 24-48 hours. Revise until perfect.",
  },
]

export default function ProcessSection() {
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
    <section ref={ref} id="process" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-20 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Simple process,
              <br />
              <span className="text-gray-400">powerful results</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No meetings, no contracts, no surprises. Just great design delivered fast.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`text-center transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-8">
                  {step.number}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
