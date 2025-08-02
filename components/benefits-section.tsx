import { Zap, Clock, DollarSign, Shield, RotateCcw, Users } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "Conversion-Focused Design",
    description: "Every pixel is crafted to drive results and maximize your ROI with data-driven design decisions.",
    color: "purple",
  },
  {
    icon: Clock,
    title: "Lightning-Fast Turnaround",
    description: "Get your designs delivered in just 48 hours. No more waiting weeks for simple design tasks.",
    color: "blue",
  },
  {
    icon: DollarSign,
    title: "Affordable Fixed Pricing",
    description: "Transparent, predictable costs. No hourly rates, no surprise bills, just one flat monthly fee.",
    color: "green",
  },
  {
    icon: Shield,
    title: "Private Design Portal Access",
    description: "Secure client dashboard where you can submit requests, track progress, and download files.",
    color: "orange",
  },
  {
    icon: RotateCcw,
    title: "Unlimited Revisions",
    description: "Perfect your designs with unlimited revisions until you're 100% satisfied with the results.",
    color: "pink",
  },
  {
    icon: Users,
    title: "Dedicated Design Team",
    description: "Work with senior-level designers who understand your brand and business objectives.",
    color: "cyan",
  },
]

const colorClasses = {
  purple: "bg-purple-100 text-purple-600",
  blue: "bg-blue-100 text-blue-600",
  green: "bg-green-100 text-green-600",
  orange: "bg-orange-100 text-orange-600",
  pink: "bg-pink-100 text-pink-600",
  cyan: "bg-cyan-100 text-cyan-600",
}

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">Why Choose KREE8?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've reimagined how design services work to give startups everything they need to build a powerful brand
            presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
            >
              <div
                className={`w-16 h-16 rounded-2xl ${colorClasses[benefit.color as keyof typeof colorClasses]} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <benefit.icon className="h-8 w-8" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>

              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
