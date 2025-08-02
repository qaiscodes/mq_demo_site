"use client"

import { useEffect, useState, useRef } from "react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "KREE8 has been instrumental in helping us scale our design operations. The quality is consistently high and the turnaround time is incredible. We've been able to launch features 3x faster.",
    author: "Sarah Chen",
    role: "CEO, TechFlow",
    company: "TechFlow",
    avatar: "/placeholder.svg?height=60&width=60&text=SC",
    rating: 5,
  },
  {
    quote:
      "The design subscription model is perfect for startups. We get professional design without the overhead of hiring full-time designers. The team understands our brand perfectly.",
    author: "Marcus Rodriguez",
    role: "Founder, GrowthLab",
    company: "GrowthLab",
    avatar: "/placeholder.svg?height=60&width=60&text=MR",
    rating: 5,
  },
  {
    quote:
      "Best investment we made for our brand. The unlimited revisions policy meant we got it perfect, and the design portal makes collaboration seamless. Highly recommend!",
    author: "Emily Watson",
    role: "CMO, StartupX",
    company: "StartupX",
    avatar: "/placeholder.svg?height=60&width=60&text=EW",
    rating: 5,
  },
  {
    quote:
      "Working with KREE8 feels like having an in-house design team, but better. They're always available, incredibly talented, and deliver exactly what we need when we need it.",
    author: "David Kim",
    role: "Product Manager, InnovateCo",
    company: "InnovateCo",
    avatar: "/placeholder.svg?height=60&width=60&text=DK",
    rating: 5,
  },
  {
    quote:
      "The quality of work is outstanding. Every design feels thoughtful and strategic. They've helped us create a brand that our customers love and trust.",
    author: "Lisa Park",
    role: "Head of Marketing, CloudTech",
    company: "CloudTech",
    avatar: "/placeholder.svg?height=60&width=60&text=LP",
    rating: 5,
  },
  {
    quote:
      "KREE8 transformed our entire visual identity. From our website to our pitch deck, everything looks professional and cohesive. The ROI has been incredible.",
    author: "Alex Thompson",
    role: "Co-founder, DataViz",
    company: "DataViz",
    avatar: "/placeholder.svg?height=60&width=60&text=AT",
    rating: 5,
  },
]

export default function TestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1))
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section ref={ref} className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Loved by <span className="text-gray-400">founders</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what startup founders and marketing leaders say about working with
              KREE8.
            </p>
          </div>

          {/* Featured Testimonial */}
          <div
            className={`bg-white rounded-3xl p-12 mb-16 text-center transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Quote className="h-12 w-12 text-gray-300 mx-auto mb-6" />
            <blockquote className="text-2xl lg:text-3xl text-gray-700 mb-8 leading-relaxed font-medium">
              "{testimonials[currentIndex].quote}"
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <img
                src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                alt={testimonials[currentIndex].author}
                className="w-16 h-16 rounded-full"
              />
              <div className="text-left">
                <div className="font-semibold text-gray-900 text-lg">{testimonials[currentIndex].author}</div>
                <div className="text-gray-600">{testimonials[currentIndex].role}</div>
              </div>
            </div>
            <div className="flex justify-center mt-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
          </div>

          {/* Testimonial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <div
                key={index}
                className={`bg-white rounded-3xl p-8 transition-all duration-1000 hover:-translate-y-2 hover:shadow-lg ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.author}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{testimonial.author}</div>
                    <div className="text-gray-600 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
