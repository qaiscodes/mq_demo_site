import type { Metadata } from "next"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ClientLogos from "@/components/client-logos"
import StatsSection from "@/components/stats-section"
import ServicesSection from "@/components/services-section"
import PortfolioSection from "@/components/portfolio-section"
import ProcessSection from "@/components/process-section"
import DashboardPreview from "@/components/dashboard-preview"
import ComparisonSection from "@/components/comparison-section"
import TestimonialsSection from "@/components/testimonials-section"
import PricingSection from "@/components/pricing-section"
import FAQSection from "@/components/faq-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "KREE8 - Design subscription for startups | Unlimited designs, 48h delivery",
  description:
    "Get unlimited design requests for a flat monthly fee. Perfect for startups and growing businesses. 48h turnaround, unlimited revisions, pause anytime.",
  keywords: "design subscription, startup design, unlimited design, design agency, UI/UX design, branding, web design",
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ClientLogos />
        <StatsSection />
        <ServicesSection />
        <PortfolioSection />
        <ProcessSection />
        <DashboardPreview />
        <ComparisonSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
