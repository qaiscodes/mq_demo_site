"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Twitter, Linkedin, Instagram } from "lucide-react"
import { useAuth } from "@/lib/auth"
import { useState } from "react"
import AuthModal from "./auth-modal"

export default function Footer() {
  const [showAuthModal, setShowAuthModal] = useState(false)
  const { user } = useAuth()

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
      <footer className="bg-gray-900 text-white">
        {/* CTA Section */}
        <section className="py-24 bg-gray-900">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 leading-tight">
              Ready to scale your
              <br />
              <span className="text-gray-400">design operations?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Join 100+ startups who trust MQ DEMO SITE with their design needs. Get started today and see the
              difference professional design makes.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 px-12 py-4 text-lg rounded-full transition-all duration-200 hover:scale-105 group"
              >
                {user ? "Go to Dashboard" : "Get started today"}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-2 border-gray-600 text-gray-300 hover:bg-gray-800 hover:border-gray-500 px-12 py-4 text-lg rounded-full bg-transparent"
              >
                Book a call
              </Button>
            </div>

            <p className="text-sm text-gray-500 mt-8">No contracts • 14-day money-back guarantee • Cancel anytime</p>
          </div>
        </section>

        {/* Footer Content */}
        <div className="border-t border-gray-800 py-16">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="md:col-span-2">
                <h3 className="text-3xl font-bold mb-6">MQ DEMO SITE</h3>
                <p className="text-gray-400 mb-8 max-w-md leading-relaxed">
                  A dedicated design team for startups. We solve your brand's biggest challenges with conversion-focused
                  design solutions that drive real results.
                </p>
                <div className="flex items-center space-x-2 mb-6">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-gray-400">Available for New Projects</span>
                </div>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-6 text-lg">Services</h4>
                <ul className="space-y-3 text-gray-400">
                  <li className="hover:text-white transition-colors cursor-pointer">Web Design</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Mobile App UI/UX</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Brand Identity</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Marketing Design</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Illustrations</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Presentations</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-6 text-lg">Company</h4>
                <ul className="space-y-3 text-gray-400">
                  <li>
                    <button
                      onClick={() => scrollToSection("achievements")}
                      className="hover:text-white transition-colors"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollToSection("portfolio")} className="hover:text-white transition-colors">
                      Portfolio
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollToSection("process")} className="hover:text-white transition-colors">
                      How it Works
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollToSection("pricing")} className="hover:text-white transition-colors">
                      Pricing
                    </button>
                  </li>
                  <li>
                    <button onClick={() => scrollToSection("faqs")} className="hover:text-white transition-colors">
                      FAQs
                    </button>
                  </li>
                  <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">© {new Date().getFullYear()} MQ DEMO SITE. All rights reserved.</p>
              <div className="flex space-x-8 mt-4 md:mt-0">
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} initialMode="signup" />
    </>
  )
}
