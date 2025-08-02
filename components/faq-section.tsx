"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "How fast will I receive my designs?",
    answer:
      "Most requests are completed within 24-48 hours. More complex projects like complete website designs may take 3-5 business days. We'll always communicate realistic timelines upfront and keep you updated throughout the process.",
  },
  {
    question: "How many revisions do I get?",
    answer:
      "Unlimited! We'll keep refining your designs until you're 100% satisfied. However, major scope changes (like completely changing the direction of a project) may require a new request to ensure we can maintain our quality standards.",
  },
  {
    question: "Can I pause my subscription?",
    answer:
      "Yes, you can pause your subscription at any time and resume when you're ready. Your remaining requests will be saved for when you return. This is perfect for seasonal businesses or when you're between projects.",
  },
  {
    question: "What if I don't like the design?",
    answer:
      "We offer unlimited revisions to ensure you're happy with the final result. Our designers will work with you to understand your feedback and make the necessary changes. If you're still not satisfied after multiple revisions, we offer a 14-day money-back guarantee.",
  },
  {
    question: "Who are the designers?",
    answer:
      "Our team consists of senior designers with 5+ years of experience working with startups and Fortune 500 companies. All designers are vetted, full-time team members who specialize in different areas like UI/UX, branding, and illustration.",
  },
  {
    question: "What's included in the subscription?",
    answer:
      "Everything! Unlimited design requests, unlimited revisions, all source files (Figma, Sketch, Adobe files), direct communication with your design team, and access to our client portal. No hidden fees or extra charges.",
  },
  {
    question: "How do I submit design requests?",
    answer:
      "Once you subscribe, you'll get access to our private client portal where you can submit requests, upload assets, track progress, and communicate with your design team. It's simple and intuitive to use.",
  },
  {
    question: "What types of design work do you do?",
    answer:
      "We cover all your design needs: web design, mobile app UI/UX, branding and logo design, marketing materials, social media graphics, presentations, illustrations, and more. If it's design-related, we can help.",
  },
  {
    question: "Do you work with existing brand guidelines?",
    answer:
      "We can work within your existing brand guidelines or help you develop new ones. Just share your brand assets and guidelines when you submit your first request, and we'll ensure consistency across all designs.",
  },
  {
    question: "What file formats do you provide?",
    answer:
      "We provide all source files including Figma, Sketch, Adobe Illustrator, and Photoshop files, plus export formats like PNG, JPG, SVG, and PDF. You own all the rights to your designs and can use them however you'd like.",
  },
  {
    question: "Can I request multiple designs at once?",
    answer:
      "Yes! You can submit multiple requests and we'll work on them in the order they're received. For Standard plan, we work on one request at a time. For Pro plan, we can work on multiple requests simultaneously.",
  },
  {
    question: "Is there a contract or commitment?",
    answer:
      "No contracts required! You can cancel or pause your subscription at any time. We believe in earning your business every month through great work and service, not by locking you into long-term contracts.",
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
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

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section ref={ref} id="faqs" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Frequently asked
              <br />
              <span className="text-gray-400">questions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Got questions? We've got answers. Here are the most common questions about our design subscription
              service.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`bg-gray-50 rounded-2xl overflow-hidden transition-all duration-1000 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-100 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  <ChevronDown
                    className={`h-5 w-5 text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-8 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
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
