import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/lib/auth"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MQ DEMO SITE - Design subscription for startups | Unlimited designs, 48h delivery",
  description:
    "Get unlimited design requests for a flat monthly fee. Perfect for startups and growing businesses. 48h turnaround, unlimited revisions, pause anytime.",
  keywords: "design subscription, startup design, unlimited design, design agency, UI/UX design, branding, web design",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
