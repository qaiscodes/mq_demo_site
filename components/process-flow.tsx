import { CheckCircle, Upload, Rocket } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: CheckCircle,
    title: "Choose Your Plan",
    description: "Select the perfect plan that fits your needs and budget. Start with our most popular plan.",
    color: "purple",
  },
  {
    number: "02",
    icon: Upload,
    title: "Submit Your Request",
    description: "Use our private portal to submit your design brief with all the details and requirements.",
    color: "blue",
  },
  {
    number: "03",
    icon: Rocket,
    title: "We Deliver in 48hrs",
    description: "Receive your professional designs within 48 hours. Request revisions until it's perfect.",
    color: "green",
  },
]

const colorClasses = {
  purple: "bg-purple-500",
  blue: "bg-blue-500",
  green: "bg-green-500",
}

export default function ProcessFlow() {
  return (
    <section id="process" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our streamlined process makes getting professional designs as easy as 1-2-3. No meetings, no back-and-forth
            emails.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300 group hover:-translate-y-2">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div
                      className={`w-12 h-12 ${colorClasses[step.color as keyof typeof colorClasses]} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                    >
                      {step.number}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="mt-8 mb-6 flex justify-center">
                    <div
                      className={`w-20 h-20 ${colorClasses[step.color as keyof typeof colorClasses]} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <step.icon className="h-10 w-10 text-white" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>

                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
