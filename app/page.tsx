import { HeroSection } from "@/components/hero-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { TicketDistributionSection } from "@/components/ticket-distribution-section"
import { PrizesShowcaseSection } from "@/components/prizes-showcase-section"
import { CtaSection } from "@/components/cta-section"
import { TermsConditionsSection } from "@/components/terms-conditions-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PrizesShowcaseSection />
      <HowItWorksSection />
      <TicketDistributionSection />
      <CtaSection />
      <TermsConditionsSection />
      <Footer />
    </main>
  )
}
