"use client"

import { useEffect, useState, useRef } from "react"
import { Check, X } from "lucide-react"

const comparisonData = [
  {
    feature: "Monthly cost",
    kree8: "$2,995",
    freelancer: "$4,000+",
    agency: "$8,000+",
    employee: "$12,000+",
  },
  {
    feature: "Design quality",
    kree8: "Senior level",
    freelancer: "Varies",
    agency: "Senior level",
    employee: "Varies",
  },
  {
    feature: "Turnaround time",
    kree8: "24-48 hours",
    freelancer: "1-2 weeks",
    agency: "2-4 weeks",
    employee: "1-2 weeks",
  },
  {
    feature: "Unlimited requests",
    kree8: true,
    freelancer: false,
    agency: false,
    employee: true,
  },
  {
    feature: "Unlimited revisions",
    kree8: true,
    freelancer: false,
    agency: false,
    employee: true,
  },
  {
    feature: "Pause anytime",
    kree8: true,
    freelancer: false,
    agency: false,
    employee: false,
  },
  {
    feature: "Design tools included",
    kree8: true,
    freelancer: false,
    agency: true,
    employee: false,
  },
  {
    feature: "Dedicated team",
    kree8: true,
    freelancer: false,
    agency: true,
    employee: false,
  },
]

export default function ComparisonSection() {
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
    <section ref={ref} className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              How we compare
              <br />
              <span className="text-gray-400">to alternatives</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See why KREE8 is the smart choice for startups looking to scale their design operations.
            </p>
          </div>

          <div
            className={`bg-gray-50 rounded-3xl p-8 overflow-x-auto transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Feature</th>
                  <th className="text-center py-4 px-4">
                    <div className="bg-gray-900 text-white rounded-xl py-2 px-4 font-bold">KREE8</div>
                  </th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-600">Freelancer</th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-600">Agency</th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-600">Full-time</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className="border-b border-gray-200 last:border-b-0">
                    <td className="py-4 px-4 font-medium text-gray-900">{row.feature}</td>
                    <td className="py-4 px-4 text-center">
                      {typeof row.kree8 === "boolean" ? (
                        row.kree8 ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )
                      ) : (
                        <span className="font-semibold text-gray-900">{row.kree8}</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-600">
                      {typeof row.freelancer === "boolean" ? (
                        row.freelancer ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )
                      ) : (
                        row.freelancer
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-600">
                      {typeof row.agency === "boolean" ? (
                        row.agency ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )
                      ) : (
                        row.agency
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-600">
                      {typeof row.employee === "boolean" ? (
                        row.employee ? (
                          <Check className="h-5 w-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="h-5 w-5 text-red-500 mx-auto" />
                        )
                      ) : (
                        row.employee
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
