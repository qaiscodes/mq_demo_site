"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote:
      "KREE8 transformed our startup's brand identity in just 48 hours. The quality exceeded our expectations and the process was seamless.",
    name: "Sarah Chen",
    role: "CEO, TechFlow",
    rating: 5,
  },
  {
    quote:
      "The design portal made collaboration effortless. We got exactly what we needed without the usual back-and-forth emails.",
    name: "Marcus Rodriguez",
    role: "Founder, GrowthLab",
    rating: 5,
  },
  {
    quote:
      "Best investment we made for our brand. The unlimited revisions policy meant we got it perfect, and the turnaround time is incredible.",
    name: "Emily Watson",
    role: "CMO, StartupX",
    rating: 5,
  },
  {
    quote:
      "Professional quality at a fraction of the cost. KREE8 helped us launch our product with confidence and style.",
    name: "David Kim",
    role: "Product Manager, InnovateCo",
    rating: 5,
  },
]

export default function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1)
  }

  const goToNext = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1)
  }

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what startup founders and marketing leaders say about working with
            KREE8.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="text-center">
              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-xl lg:text-2xl text-gray-700 mb-8 leading-relaxed">
                "{testimonials[currentIndex].quote}"
              </blockquote>

              {/* Author */}
              <div className="mb-8">
                <div className="font-bold text-gray-900 text-lg">{testimonials[currentIndex].name}</div>
                <div className="text-gray-600">{testimonials[currentIndex].role}</div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <Button variant="outline" size="sm" onClick={goToPrevious} className="rounded-full p-2 bg-transparent">
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {/* Dots */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentIndex ? "bg-purple-600" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>

              <Button variant="outline" size="sm" onClick={goToNext} className="rounded-full p-2 bg-transparent">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
