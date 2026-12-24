import { useState, type KeyboardEvent } from "react"

import { tasks } from "@/benchmark-data"

const views = ["All runs", "Run 1", "Run 2", "Run 3"]
const outcomes = {
  pass: "Passed",
  timeout: "Timed out",
  wrong_answer: "Wrong answer",
  gave_up: "Gave up",
}

const cobol = tasks.findIndex(([name]) => name === "cobol-modernization")
type Task = (typeof tasks)[number]

function resultFor([, results]: Task, view: number) {
  if (view !== 0) return results[view - 1] === "pass" ? "pass" : "fail"
  const passes = results.filter((result) => result === "pass").length
  if (passes === results.length) return "pass"
  return passes === 0 ? "fail" : "mixed"
}

function describe([, results, commands]: Task, view: number) {
  if (view === 0) return results.map((result) => outcomes[result]).join(" · ")
  const count = commands[view - 1]
  return `${outcomes[results[view - 1]]} · ${count} command${count === 1 ? "" : "s"}`
}

// Keep the chart to one tab stop. The number of columns changes on phones.
function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
  const grid = event.currentTarget.parentElement!
  const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length
  const next: Record<string, number> = {
    ArrowLeft: index - 1,
    ArrowRight: index + 1,
    ArrowUp: index - columns,
    ArrowDown: index + columns,
    Home: 0,
    End: tasks.length - 1,
  }
  if (!Object.hasOwn(next, event.key)) return
  event.preventDefault()
  const button = grid.children.item(next[event.key])
  if (button instanceof HTMLButtonElement) button.focus()
}

export function Benchmark() {
  const [view, setView] = useState(0)
  const [selected, setSelected] = useState(cobol)
  const [hovered, setHovered] = useState<number | null>(null)
  const current = hovered ?? selected
  const totals = { pass: 0, mixed: 0, fail: 0 }
  const cells = tasks.map((task, index) => {
    const result = resultFor(task, view)
    totals[result]++
    return (
      <button
        key={task[0]}
        type="button"
        data-result={result}
        data-current={current === index}
        tabIndex={index === selected ? 0 : -1}
        aria-label={`${task[0]}, ${describe(task, view)}`}
        aria-pressed={selected === index}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(index)
        }}
        onFocus={() => {
          setHovered(null)
          setSelected(index)
        }}
        onClick={() => setSelected(index)}
        onKeyDown={(event) => navigate(event, index)}
      />
    )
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
      <div
        className="task-grid"
        role="group"
        aria-label="Tasks. Use the arrow keys to explore."
        onPointerLeave={() => setHovered(null)}
      >
        {cells}
      </div>
      <div className="task-detail">
        <code>{tasks[current][0]}</code>
        <span>{describe(tasks[current], view)}</span>
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        <span className="sr-only">{views[view]}</span>
        <span data-result="pass">
          {totals.pass} {view === 0 ? "passed all 3" : "passed"}
        </span>
        {view === 0 && <span data-result="mixed">{totals.mixed} mixed</span>}
        <span data-result="fail">
          {totals.fail}{" "}
          {view === 0 ? (
            <span>
              never<span className="max-[22rem]:sr-only"> passed</span>
            </span>
          ) : (
            "didn’t pass"
          )}
        </span>
      </figcaption>
    </figure>
  )
}
