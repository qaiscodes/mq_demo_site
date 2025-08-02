"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  Upload,
  Download,
  MessageCircle,
  Pause,
  Settings,
  User,
  Bell,
  Search,
  Calendar,
  FileText,
  ImageIcon,
  Video,
  Palette,
  Monitor,
  Smartphone,
  LogOut,
} from "lucide-react"
import { useAuth } from "@/lib/auth"
import { useRouter } from "next/navigation"

const mockRequests = [
  {
    id: "REQ-001",
    title: "Landing page redesign",
    type: "Web Design",
    status: "In Progress",
    priority: "High",
    createdAt: "2024-01-15",
    dueDate: "2024-01-17",
    description: "Redesign the main landing page to improve conversion rates",
    designer: "Sarah Chen",
    progress: 75,
    files: [
      { name: "landing-v1.fig", type: "figma", size: "2.4 MB" },
      { name: "assets.zip", type: "zip", size: "15.2 MB" },
    ],
    messages: 3,
  },
  {
    id: "REQ-002",
    title: "Mobile app icons",
    type: "Icons",
    status: "Completed",
    priority: "Medium",
    createdAt: "2024-01-12",
    dueDate: "2024-01-14",
    description: "Create icon set for mobile application",
    designer: "Marcus Rodriguez",
    progress: 100,
    files: [
      { name: "icons-final.svg", type: "svg", size: "1.8 MB" },
      { name: "icon-guidelines.pdf", type: "pdf", size: "3.2 MB" },
    ],
    messages: 5,
  },
  {
    id: "REQ-003",
    title: "Brand guidelines document",
    type: "Branding",
    status: "Review",
    priority: "Low",
    createdAt: "2024-01-10",
    dueDate: "2024-01-16",
    description: "Complete brand guidelines with logo usage, colors, and typography",
    designer: "Emily Watson",
    progress: 90,
    files: [{ name: "brand-guidelines-v2.pdf", type: "pdf", size: "8.7 MB" }],
    messages: 2,
  },
  {
    id: "REQ-004",
    title: "Social media templates",
    type: "Marketing",
    status: "Queued",
    priority: "Medium",
    createdAt: "2024-01-16",
    dueDate: "2024-01-18",
    description: "Instagram and LinkedIn post templates for Q1 campaign",
    designer: "David Kim",
    progress: 0,
    files: [],
    messages: 1,
  },
]

const statusColors = {
  "In Progress": "bg-blue-100 text-blue-800",
  Completed: "bg-green-100 text-green-800",
  Review: "bg-yellow-100 text-yellow-800",
  Queued: "bg-gray-100 text-gray-800",
}

const priorityColors = {
  High: "bg-red-100 text-red-800",
  Medium: "bg-orange-100 text-orange-800",
  Low: "bg-green-100 text-green-800",
}

const typeIcons = {
  "Web Design": Monitor,
  "Mobile Design": Smartphone,
  Branding: Palette,
  Marketing: ImageIcon,
  Icons: FileText,
  Video: Video,
}

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("requests")
  const [showNewRequestModal, setShowNewRequestModal] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [showUserMenu, setShowUserMenu] = useState(false)

  const { user, logout } = useAuth()
  const router = useRouter()

  const filteredRequests = mockRequests.filter((request) => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "All" || request.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">MQ DEMO SITE Dashboard</h1>
              <Badge className="bg-green-100 text-green-800">Active Subscription</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="h-5 w-5" />
              </Button>
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
                >
                  <img
                    src={user?.avatar || "/placeholder.svg?height=32&width=32&text=U"}
                    alt="Profile"
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm font-medium text-gray-700">{user?.name}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2">
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <nav className="p-6">
            <div className="space-y-2">
              <button
                onClick={() => setActiveTab("requests")}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-colors ${
                  activeTab === "requests" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <FileText className="h-5 w-5" />
                <span>Design Requests</span>
              </button>
              <button
                onClick={() => setActiveTab("files")}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-colors ${
                  activeTab === "files" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Download className="h-5 w-5" />
                <span>Files & Assets</span>
              </button>
              <button
                onClick={() => setActiveTab("messages")}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-colors ${
                  activeTab === "messages" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <MessageCircle className="h-5 w-5" />
                <span>Messages</span>
                <Badge className="ml-auto bg-red-100 text-red-800">3</Badge>
              </button>
              <button
                onClick={() => setActiveTab("billing")}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-colors ${
                  activeTab === "billing" ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Calendar className="h-5 w-5" />
                <span>Billing & Usage</span>
              </button>
            </div>

            <div className="mt-8 p-4 bg-gray-50 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">Quick Stats</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Active Requests</span>
                  <span className="font-medium">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed</span>
                  <span className="font-medium">1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">In Queue</span>
                  <span className="font-medium">1</span>
                </div>
              </div>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {activeTab === "requests" && (
            <div>
              {/* Header Actions */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Design Requests</h2>
                  <p className="text-gray-600 mt-1">Manage and track your design projects</p>
                </div>
                <Button
                  onClick={() => setShowNewRequestModal(true)}
                  className="bg-gray-900 hover:bg-gray-800 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Request
                </Button>
              </div>

              {/* Filters */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-200 rounded-lg bg-white"
                >
                  <option value="All">All Status</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Review">Review</option>
                  <option value="Queued">Queued</option>
                </select>
              </div>

              {/* Requests Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredRequests.map((request) => {
                  const TypeIcon = typeIcons[request.type as keyof typeof typeIcons] || FileText
                  return (
                    <div
                      key={request.id}
                      className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-200 cursor-pointer"
                      onClick={() => setSelectedRequest(request.id)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                            <TypeIcon className="h-5 w-5 text-gray-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{request.title}</h3>
                            <p className="text-sm text-gray-500">{request.id}</p>
                          </div>
                        </div>
                        <Badge className={statusColors[request.status as keyof typeof statusColors]}>
                          {request.status}
                        </Badge>
                      </div>

                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{request.description}</p>

                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>Due: {new Date(request.dueDate).toLocaleDateString()}</span>
                          <Badge className={priorityColors[request.priority as keyof typeof priorityColors]} size="sm">
                            {request.priority}
                          </Badge>
                        </div>
                      </div>

                      {request.status === "In Progress" && (
                        <div className="mb-4">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="text-gray-900 font-medium">{request.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${request.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <User className="h-4 w-4" />
                          <span>{request.designer}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                          {request.files.length > 0 && (
                            <div className="flex items-center space-x-1 text-sm text-gray-500">
                              <Download className="h-4 w-4" />
                              <span>{request.files.length}</span>
                            </div>
                          )}
                          <div className="flex items-center space-x-1 text-sm text-gray-500">
                            <MessageCircle className="h-4 w-4" />
                            <span>{request.messages}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {activeTab === "files" && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Files & Assets</h2>
                  <p className="text-gray-600 mt-1">Download your completed designs and source files</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockRequests
                  .filter((req) => req.files.length > 0)
                  .map((request) =>
                    request.files.map((file, index) => (
                      <div
                        key={`${request.id}-${index}`}
                        className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-200"
                      >
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                            <FileText className="h-6 w-6 text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{file.name}</h3>
                            <p className="text-sm text-gray-500">{file.size}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">From: {request.title}</p>
                        <Button size="sm" className="w-full">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    )),
                  )}
              </div>
            </div>
          )}

          {activeTab === "messages" && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Messages</h2>
                  <p className="text-gray-600 mt-1">Communicate with your design team</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center space-x-3">
                    <img
                      src="/placeholder.svg?height=40&width=40&text=SC"
                      alt="Sarah Chen"
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">Sarah Chen</h3>
                      <p className="text-sm text-gray-500">Lead Designer • Online</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
                  <div className="flex space-x-3">
                    <img
                      src="/placeholder.svg?height=32&width=32&text=SC"
                      alt="Sarah"
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-2xl p-4">
                        <p className="text-gray-900">
                          Hi! I've uploaded the first version of your landing page redesign. Take a look and let me know
                          what you think!
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 justify-end">
                    <div className="flex-1 max-w-md">
                      <div className="bg-gray-900 text-white rounded-2xl p-4">
                        <p>Looks great! Can we make the CTA button a bit larger and maybe try a different color?</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 text-right">1 hour ago</p>
                    </div>
                    <img
                      src={user?.avatar || "/placeholder.svg?height=32&width=32&text=U"}
                      alt="You"
                      className="w-8 h-8 rounded-full"
                    />
                  </div>

                  <div className="flex space-x-3">
                    <img
                      src="/placeholder.svg?height=32&width=32&text=SC"
                      alt="Sarah"
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="bg-gray-100 rounded-2xl p-4">
                        <p className="text-gray-900">
                          I'll make those changes and have an updated version ready for you in a few hours.
                        </p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">30 minutes ago</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-gray-200">
                  <div className="flex space-x-3">
                    <Input placeholder="Type your message..." className="flex-1" />
                    <Button>Send</Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Billing & Usage</h2>
                  <p className="text-gray-600 mt-1">Manage your subscription and view usage</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Button variant="outline">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause Subscription
                  </Button>
                  <Button variant="outline">Upgrade Plan</Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Current Plan</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">Standard</p>
                  <p className="text-gray-600">$2,995/month</p>
                  <div className="mt-4">
                    <Badge className="bg-green-100 text-green-800">Active</Badge>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">Next Billing</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">Feb 15</p>
                  <p className="text-gray-600">$2,995.00</p>
                  <div className="mt-4">
                    <Badge className="bg-blue-100 text-blue-800">Auto-renew</Badge>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-2">This Month</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-1">4</p>
                  <p className="text-gray-600">Requests submitted</p>
                  <div className="mt-4">
                    <Badge className="bg-gray-100 text-gray-800">Unlimited</Badge>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Recent Invoices</h3>
                <div className="space-y-4">
                  {[
                    { date: "Jan 15, 2024", amount: "$2,995.00", status: "Paid" },
                    { date: "Dec 15, 2023", amount: "$2,995.00", status: "Paid" },
                    { date: "Nov 15, 2023", amount: "$2,995.00", status: "Paid" },
                  ].map((invoice, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{invoice.date}</p>
                        <p className="text-sm text-gray-500">MQ DEMO SITE Design Subscription</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">{invoice.amount}</p>
                        <Badge className="bg-green-100 text-green-800">{invoice.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* New Request Modal */}
      {showNewRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">New Design Request</h2>
              <Button variant="ghost" onClick={() => setShowNewRequestModal(false)}>
                ×
              </Button>
            </div>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Request Title</label>
                <Input placeholder="e.g., Landing page redesign" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Design Type</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white">
                  <option>Web Design</option>
                  <option>Mobile Design</option>
                  <option>Branding</option>
                  <option>Marketing Materials</option>
                  <option>Illustrations</option>
                  <option>Presentations</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white">
                  <option>Medium</option>
                  <option>High</option>
                  <option>Low</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <Textarea
                  placeholder="Describe your design request in detail. Include any specific requirements, preferences, or inspiration..."
                  rows={4}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Attachments</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Drop files here or click to upload</p>
                  <p className="text-sm text-gray-500 mt-1">PNG, JPG, PDF, Figma files up to 50MB</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => setShowNewRequestModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-gray-900 hover:bg-gray-800 text-white">
                  Submit Request
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
