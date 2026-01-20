import { HeroSection } from "@/components/hero-section"
import { WhatPmieIs } from "@/components/what-pmie-is"
import { WhatPmieIsNot } from "@/components/what-pmie-is-not"
import { HowToUse } from "@/components/how-to-use"
import { EvidenceTransparency } from "@/components/evidence-transparency"
import { LanguageInterpretation } from "@/components/language-interpretation"
import { Footer } from "@/components/footer"

export default function AboutPMIE() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <HeroSection />
        <div className="mt-16 space-y-16">
          <WhatPmieIs />
          <WhatPmieIsNot />
          <HowToUse />
          <EvidenceTransparency />
          <LanguageInterpretation />
        </div>
        <Footer />
      </div>
    </main>
  )
}
