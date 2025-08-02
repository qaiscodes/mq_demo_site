import { Check, X } from "lucide-react"

const comparisonData = [
  {
    feature: "Cost per month",
    kree8: "$2,995",
    employee: "$8,000+",
    agency: "$15,000+",
  },
  {
    feature: "Senior-Level Designer",
    kree8: true,
    employee: false,
    agency: true,
  },
  {
    feature: "Turnaround Time",
    kree8: "48 hours",
    employee: "1-2 weeks",
    agency: "2-4 weeks",
  },
  {
    feature: "Flexibility",
    kree8: "Pause anytime",
    employee: "Limited",
    agency: "Contract bound",
  },
  {
    feature: "Unlimited Revisions",
    kree8: true,
    employee: false,
    agency: false,
  },
  {
    feature: "Portal Access",
    kree8: true,
    employee: false,
    agency: false,
  },
  {
    feature: "Design Tools Included",
    kree8: true,
    employee: false,
    agency: true,
  },
  {
    feature: "Multiple Requests",
    kree8: true,
    employee: true,
    agency: false,
  },
]

export default function ComparisonTable() {
  return (
    <section id="comparison" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">Why KREE8 Wins</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Compare us to hiring full-time employees or traditional agencies. The choice is clear.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left py-6 px-6 font-semibold text-gray-900">Feature</th>
                    <th className="text-center py-6 px-6">
                      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl py-3 px-4 font-bold">
                        KREE8
                      </div>
                    </th>
                    <th className="text-center py-6 px-6 font-semibold text-gray-600">Full-time Employee</th>
                    <th className="text-center py-6 px-6 font-semibold text-gray-600">Traditional Agency</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-4 px-6 font-medium text-gray-900">{row.feature}</td>
                      <td className="py-4 px-6 text-center">
                        {typeof row.kree8 === "boolean" ? (
                          row.kree8 ? (
                            <Check className="h-6 w-6 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-red-500 mx-auto" />
                          )
                        ) : (
                          <span className="font-semibold text-purple-600">{row.kree8}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 text-center text-gray-600">
                        {typeof row.employee === "boolean" ? (
                          row.employee ? (
                            <Check className="h-6 w-6 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-red-500 mx-auto" />
                          )
                        ) : (
                          row.employee
                        )}
                      </td>
                      <td className="py-4 px-6 text-center text-gray-600">
                        {typeof row.agency === "boolean" ? (
                          row.agency ? (
                            <Check className="h-6 w-6 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-6 w-6 text-red-500 mx-auto" />
                          )
                        ) : (
                          row.agency
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
