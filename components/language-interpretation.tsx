export function LanguageInterpretation() {
  const allowedPhrases = [
    { phrase: '"Observed"', description: "Indicates data has been recorded from a source" },
    { phrase: '"Evidence suggests"', description: "Multiple data points support a pattern" },
    { phrase: '"May indicate"', description: "A possible interpretation with acknowledged uncertainty" },
    { phrase: '"Data shows"', description: "Direct reference to recorded information" },
    { phrase: '"Historically"', description: "Based on past observations within the dataset" },
    { phrase: '"Appears to"', description: "Tentative observation requiring verification" },
  ]

  return (
    <section>
      <h2 className="text-xl font-medium text-foreground">Language & Interpretation</h2>
      <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
        <p>
          The language used within PMIE is intentionally observational and qualified. 
          This reflects the system's role as an intelligence layer rather than an 
          authoritative source.
        </p>
        <p>
          Users will encounter phrasing designed to communicate degrees of 
          evidence and uncertainty. The following examples illustrate the 
          intended register:
        </p>
      </div>
      <div className="mt-6 space-y-2">
        {allowedPhrases.map((item, index) => (
          <div 
            key={index} 
            className="flex flex-col gap-1 rounded border border-border bg-card p-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <code className="text-sm font-mono text-foreground whitespace-nowrap">
              {item.phrase}
            </code>
            <span className="text-sm text-muted-foreground">
              {item.description}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
        This calibrated language is not intended to diminish confidence in the data, 
        but to accurately represent the nature of market intelligence and support 
        informed interpretation.
      </p>
    </section>
  )
}
