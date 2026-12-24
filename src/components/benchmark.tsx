import { useState } from "react"

// Joint pass patterns across the three runs. A task keeps its position when
// switching runs. Source: BadgerForge v1.0-submission, eval/results/tool1x-{1,2,3}.csv.
const tasks = [
  ["111", 46],
  ["110", 6],
  ["101", 1],
  ["011", 7],
  ["100", 5],
  ["010", 2],
  ["001", 3],
  ["000", 19],
] as const

const views = ["All runs", "Run 1", "Run 2", "Run 3"]
type Result = "pass" | "mixed" | "fail"

function resultFor(pattern: string, view: number): Result {
  if (view !== 0) return pattern[view - 1] === "1" ? "pass" : "fail"
  if (pattern === "111") return "pass"
  if (pattern === "000") return "fail"
  return "mixed"
}

export function Benchmark() {
  const [view, setView] = useState(0)
  const totals = { pass: 0, mixed: 0, fail: 0 }
  const cells = tasks.flatMap(([pattern, count]) => {
    const result = resultFor(pattern, view)
    totals[result] += count
    return Array.from({ length: count }, (_, i) => (
      <span key={pattern + i} data-result={result} />
    ))
  })

  return (
    <figure aria-label="BadgerForge benchmark results">
      <div className="runs" role="group" aria-label="Choose benchmark run">
        {views.map((label, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={view === index}
            onClick={() => setView(index)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="task-grid" aria-hidden="true">
        {cells}
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        <span className="sr-only">{views[view]}</span>
        <span data-result="pass">
          {totals.pass} {view === 0 ? "passed all three" : "passed"}
        </span>
        {view === 0 && (
          <span data-result="mixed">{totals.mixed} mixed results</span>
        )}
        <span data-result="fail">
          {totals.fail} {view === 0 ? "never passed" : "didn’t pass"}
        </span>
      </figcaption>
    </figure>
  )
}
