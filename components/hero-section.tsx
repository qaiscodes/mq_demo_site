"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Zap, Clock, DollarSign } from "lucide-react"
import { useAuth } from "@/lib/auth"
import AuthModal from "./auth-modal"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleGetStarted = () => {
    if (user) {
      window.location.href = "/dashboard"
    } else {
      setShowAuthModal(true)
    }
  }

  return (
    <>
      <section className="pt-20 pb-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div
              className={`text-center transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="inline-flex items-center bg-gray-100 rounded-full px-4 py-2 mb-8">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm text-gray-700 font-medium">Available for new projects</span>
              </div>

              <h1 className="text-5xl lg:text-7xl xl:text-8xl font-bold text-gray-900 mb-8 leading-tight tracking-tight">
                Design subscription
                <br />
                <span className="text-gray-400">for startups</span>
              </h1>

              <p className="text-xl lg:text-2xl text-gray-600 mb-16 max-w-3xl mx-auto leading-relaxed">
                Get unlimited design requests for a flat monthly fee.
                <br />
                Perfect for startups and growing businesses.
              </p>

              <div
                className={`flex flex-col sm:flex-row gap-6 justify-center items-center mb-20 transition-all duration-1000 delay-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <Button
                  onClick={handleGetStarted}
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 text-lg rounded-full group transition-all duration-200 hover:scale-105"
                >
                  {user ? "Go to Dashboard" : "Get Started"}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  onClick={() => scrollToSection("portfolio")}
                  variant="ghost"
                  size="lg"
                  className="text-gray-600 hover:text-gray-900 px-8 py-4 text-lg rounded-full group transition-all duration-200"
                >
                  <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  See our work
                </Button>
              </div>
            </div>

            {/* Hero Cards */}
            <div
              className={`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <div className="bg-gray-50 rounded-3xl p-8 hover:bg-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg group">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Fast turnaround</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Get your designs back in 24-48 hours on average. No more waiting weeks for simple tasks.
                </p>
              </div>

              <div className="bg-gray-50 rounded-3xl p-8 hover:bg-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <DollarSign className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Fixed monthly rate</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  One flat fee, no surprises. Pause or cancel anytime. Much more cost-effective than hiring.
                </p>
              </div>

              <div className="bg-gray-50 rounded-3xl p-8 hover:bg-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg group">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Top-tier quality</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Work with senior designers who have worked with top startups and Fortune 500 companies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} initialMode="signup" />
    </>
  )
}
