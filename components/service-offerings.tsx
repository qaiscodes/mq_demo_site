import { Monitor, Smartphone, Palette, PresentationIcon as PresentationChart, Share2, Video } from "lucide-react"

const services = [
  {
    icon: Monitor,
    title: "Website & Landing Page Design",
    description: "Conversion-optimized websites and landing pages that turn visitors into customers.",
    features: ["Responsive Design", "SEO Optimized", "Fast Loading", "Mobile First"],
  },
  {
    icon: Smartphone,
    title: "Mobile App UI/UX",
    description: "Intuitive mobile app interfaces that provide exceptional user experiences.",
    features: ["User Research", "Wireframing", "Prototyping", "User Testing"],
  },
  {
    icon: Palette,
    title: "Branding & Copywriting",
    description: "Complete brand identity packages with compelling copy that resonates.",
    features: ["Logo Design", "Brand Guidelines", "Copywriting", "Brand Strategy"],
  },
  {
    icon: PresentationChart,
    title: "Pitch Decks & Presentations",
    description: "Investor-ready pitch decks and presentations that secure funding.",
    features: ["Investor Decks", "Sales Presentations", "Templates", "Storytelling"],
  },
  {
    icon: Share2,
    title: "Social Media Graphics",
    description: "Eye-catching social media content that drives engagement and growth.",
    features: ["Post Templates", "Story Graphics", "Ad Creatives", "Brand Consistency"],
  },
  {
    icon: Video,
    title: "Video & Motion Graphics",
    description: "Dynamic video content and animations that capture attention.",
    features: ["Explainer Videos", "Animations", "Motion Graphics", "Video Editing"],
  },
]

export default function ServiceOfferings() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to completion, we handle all your design needs with professional quality and lightning-fast
            delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="h-8 w-8 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>

              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
