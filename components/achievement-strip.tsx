"use client"

import { useEffect, useState } from "react"
import { Users, Clock, DollarSign, Award } from "lucide-react"

interface CounterProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
}

function Counter({ end, duration = 2000, suffix = "", prefix = "" }: CounterProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  )
}

export default function AchievementStrip() {
  return (
    <section id="achievements" className="py-16 bg-white border-y border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              <Counter end={95} suffix="+" />
            </div>
            <p className="text-gray-600 font-medium">Brands Served</p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              <Counter end={8} suffix=" Years" />
            </div>
            <p className="text-gray-600 font-medium">of Experience</p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              <Counter end={100} prefix="$" suffix="K+" />
            </div>
            <p className="text-gray-600 font-medium">Saved for Brands</p>
          </div>

          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                <Award className="h-8 w-8 text-orange-600" />
              </div>
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              <Counter end={98} suffix="%" />
            </div>
            <p className="text-gray-600 font-medium">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  )
}
