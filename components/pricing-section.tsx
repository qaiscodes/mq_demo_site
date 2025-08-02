"use client"

import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Check, Zap, Users, Clock } from "lucide-react"
import { useAuth } from "@/lib/auth"
import AuthModal from "./auth-modal"

const plans = [
  {
    name: "Standard",
    price: "$2,995",
    period: "per month",
    description: "Perfect for startups and growing businesses",
    features: [
      "Unlimited design requests",
      "24-48 hour turnaround",
      "Unlimited revisions",
      "Pause or cancel anytime",
      "Dedicated design team",
      "All source files included",
      "Design system creation",
      "Brand guidelines",
    ],
    popular: true,
    icon: Zap,
  },
  {
    name: "Pro",
    price: "$4,995",
    period: "per month",
    description: "For teams that need faster turnaround",
    features: [
      "Everything in Standard",
      "12-24 hour turnaround",
      "Priority support",
      "Multiple brand management",
      "Advanced animations",
      "Video & motion graphics",
      "Dedicated account manager",
      "Weekly strategy calls",
    ],
    popular: false,
    icon: Users,
  },
]

export default function PricingSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [billingCycle, setBillingCycle] = useState("monthly")
  const [showAuthModal, setShowAuthModal] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const { user } = useAuth()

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

  const handleGetStarted = () => {
    if (user) {
      window.location.href = "/dashboard"
    } else {
      setShowAuthModal(true)
    }
  }

  return (
    <>
      <section ref={ref} id="pricing" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div
              className={`text-center mb-16 transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Simple pricing,
                <br />
                <span className="text-gray-400">no surprises</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Choose the plan that fits your needs. Pause or cancel anytime.
              </p>

              {/* Billing Toggle */}
              <div className="inline-flex items-center bg-gray-100 rounded-full p-1 mb-12">
                <button
                  onClick={() => setBillingCycle("monthly")}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    billingCycle === "monthly" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle("yearly")}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    billingCycle === "yearly" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600"
                  }`}
                >
                  Yearly
                  <span className="ml-2 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Save 20%</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative bg-gray-50 rounded-3xl p-8 lg:p-12 transition-all duration-1000 hover:shadow-xl hover:-translate-y-2 ${
                    plan.popular ? "ring-2 ring-gray-900" : ""
                  } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium">
                        Most Popular
                      </div>
                    </div>
                  )}

                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <plan.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    <div className="mb-2">
                      <span className="text-5xl font-bold text-gray-900">
                        {billingCycle === "yearly" && plan.name === "Standard"
                          ? "$2,396"
                          : billingCycle === "yearly" && plan.name === "Pro"
                            ? "$3,996"
                            : plan.price}
                      </span>
                      <span className="text-gray-600 ml-2">{plan.period}</span>
                    </div>
                    {billingCycle === "yearly" && (
                      <p className="text-sm text-green-600 font-medium">Save $7,188 per year</p>
                    )}
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={handleGetStarted}
                    size="lg"
                    className={`w-full py-4 text-lg rounded-full transition-all duration-200 hover:scale-105 ${
                      plan.popular
                        ? "bg-gray-900 hover:bg-gray-800 text-white"
                        : "bg-white border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                    }`}
                  >
                    {user ? "Go to Dashboard" : "Get started"}
                  </Button>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div
              className={`text-center mt-16 transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="bg-gray-50 rounded-3xl p-8 max-w-4xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <Clock className="h-8 w-8 text-gray-600 mx-auto mb-4" />
                    <h4 className="font-semibold text-gray-900 mb-2">14-day trial</h4>
                    <p className="text-gray-600 text-sm">Try risk-free for 14 days</p>
                  </div>
                  <div className="text-center">
                    <Users className="h-8 w-8 text-gray-600 mx-auto mb-4" />
                    <h4 className="font-semibold text-gray-900 mb-2">No contracts</h4>
                    <p className="text-gray-600 text-sm">Cancel or pause anytime</p>
                  </div>
                  <div className="text-center">
                    <Zap className="h-8 w-8 text-gray-600 mx-auto mb-4" />
                    <h4 className="font-semibold text-gray-900 mb-2">Instant access</h4>
                    <p className="text-gray-600 text-sm">Start submitting requests today</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} initialMode="signup" />
    </>
  )
}
