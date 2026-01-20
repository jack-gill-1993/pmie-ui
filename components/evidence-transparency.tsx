export function EvidenceTransparency() {
  return (
    <section>
      <h2 className="text-xl font-medium text-foreground">Evidence & Transparency</h2>
      <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
        <p>
          PMIE is designed to make its evidence basis explicit. Where possible, 
          the system surfaces the underlying data sources, timestamps, and 
          provenance of information presented.
        </p>
        <p>
          Uncertainty is acknowledged rather than obscured. When data is incomplete, 
          conflicting, or derived from limited sources, this context is communicated 
          to the user. Confidence indicators, where present, reflect the breadth 
          and consistency of available evidence—not predictive certainty.
        </p>
        <p>
          Data freshness varies by source. Users should note the observation dates 
          associated with specific data points and consider temporal relevance 
          in their analysis.
        </p>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded border border-border bg-card p-4">
          <p className="text-sm font-medium text-foreground">Source Attribution</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Data sources are identified where available to support verification.
          </p>
        </div>
        <div className="rounded border border-border bg-card p-4">
          <p className="text-sm font-medium text-foreground">Uncertainty Disclosure</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Gaps and limitations in data are communicated transparently.
          </p>
        </div>
      </div>
    </section>
  )
}
