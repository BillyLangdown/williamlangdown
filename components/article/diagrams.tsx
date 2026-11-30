/* Diagrams built as real text, so they reflow on a phone and read in order with
   a screen reader. No separate text alternative is needed. They use the article
   table's surface. */

const surfaceClass = 'mt-8 rounded-surface border border-ink/15 bg-paper'
const titleClass = '!mt-0 border-b border-ink/15 bg-bone-deep px-4 py-3 text-label font-semibold text-ink'

/** A process from first report to finish: what happens, and where it can slip. */
export function ProcessDiagram({ title, steps, note }: { title: string; steps: { name: string; body: string; risk: string }[]; note: string }) {
  return (
    <figure className="mt-8">
      <div className="overflow-hidden rounded-surface border border-ink/15 bg-paper">
        <p className={titleClass}>{title}</p>
        <ol className="!m-0 !list-none !p-0">
          {steps.map((step, i) => (
            <li key={step.name} className="!m-0 grid grid-cols-1 gap-2 border-t border-ink/10 px-4 py-4 first:border-t-0 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-6">
              <div className="border-l-2 border-terracotta pl-3">
                <span className="block font-semibold text-ink">{step.name}</span>
                <span className="block text-support text-secondary">{step.body}</span>
              </div>
              <span className="block text-support text-secondary">
                <span className="font-semibold text-ink">Can slip when: </span>
                {step.risk}
              </span>
              {i < steps.length - 1 && <span className="sr-only">Then:</span>}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-3 text-support text-secondary">{note}</figcaption>
    </figure>
  )
}

/** Questions asked in order. The first answer that stops the sequence names the
    approach to investigate. */
export function DecisionGuide({
  title,
  questions,
  otherwise,
  note,
}: {
  title: string
  questions: { question: string; stopOn: 'Yes' | 'No'; outcome: string; detail: string }[]
  otherwise: { outcome: string; detail: string }
  note: string
}) {
  const result = (outcome: string, detail: string) => (
    <span className="mt-3 block rounded-control bg-navy px-4 py-3 text-support text-bone/85">
      <span className="block font-semibold text-bone">{outcome}</span>
      {detail}
    </span>
  )
  return (
    <figure className={surfaceClass}>
      <p className={`${titleClass} rounded-t-surface`}>{title}</p>
      <ol className="!m-0 !list-none !p-0">
        {questions.map((q, i) => (
          <li key={q.question} className="!m-0 border-t border-ink/10 px-4 py-4 first:border-t-0">
            <span className="block font-semibold text-ink">
              Question {i + 1}. {q.question}
            </span>
            <span className="mt-1 block text-support text-secondary">
              If {q.stopOn.toLowerCase()}, stop here:
            </span>
            {result(q.outcome, q.detail)}
            <span className="mt-2 block text-support text-secondary">
              If {q.stopOn === 'Yes' ? 'no' : 'yes'}, {i < questions.length - 1 ? `go to question ${i + 2}.` : 'see below.'}
            </span>
          </li>
        ))}
        <li className="!m-0 border-t border-ink/10 px-4 py-4">
          <span className="block font-semibold text-ink">If you pass all {questions.length} questions</span>
          {result(otherwise.outcome, otherwise.detail)}
        </li>
      </ol>
      <figcaption className="border-t border-ink/10 px-4 py-3 text-support text-secondary">{note}</figcaption>
    </figure>
  )
}
