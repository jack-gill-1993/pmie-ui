export function WhatPmieIsNot() {
  const exclusions = [
    "A recommendation engine for buying, selling, or trading assets",
    "A financial advisory or valuation service",
    "A predictive model that guarantees outcomes",
    "A substitute for professional due diligence",
    "An automated decision-making system",
    "A source of legally binding market valuations",
  ]

  return (
    <section>
      <h2 className="text-xl font-medium text-foreground">What PMIE Is Not</h2>
      <ul className="mt-6 space-y-3">
        {exclusions.map((item, index) => (
          <li key={index} className="flex items-start gap-3 text-muted-foreground">
            <span className="mt-1.5 block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-border" />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
