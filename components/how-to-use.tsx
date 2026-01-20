export function HowToUse() {
  return (
    <section>
      <h2 className="text-xl font-medium text-foreground">How PMIE Should Be Used</h2>
      <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
        <p>
          PMIE is intended as an advisory resource. Users should treat the information 
          presented as one input among many in their research and decision-making processes.
        </p>
        <p>
          The system supports exploratory analysis, trend observation, and 
          contextual research. It is most effective when used alongside 
          independent verification, domain expertise, and appropriate 
          professional consultation.
        </p>
        <p>
          Users are encouraged to cross-reference findings, consider data 
          limitations, and apply appropriate scepticism to any patterns 
          or correlations surfaced by the system.
        </p>
      </div>
      <div className="mt-6 rounded border border-border bg-card p-4">
        <p className="text-sm text-foreground font-medium">
          Final decisions remain with the user.
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          PMIE does not prescribe actions. All interpretations, conclusions, 
          and resulting decisions are the sole responsibility of the user.
        </p>
      </div>
    </section>
  )
}
