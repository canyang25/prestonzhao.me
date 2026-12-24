import { Minus, Plus } from "lucide-react"

import { Benchmark } from "@/components/benchmark"
import { notes } from "@/content"

export function EngineeringNotes() {
  return (
    <section aria-labelledby="notes">
      <h2 id="notes">Engineering notes</h2>
      {notes.map((note) => (
        <details key={note.id} id={note.id} name="engineering-notes">
          <summary>
            <span>{note.title}</span>
            <small>{note.project}</small>
            <Plus className="expand" size={15} aria-hidden />
            <Minus className="collapse-note" size={15} aria-hidden />
          </summary>
          <div className="note-body">
            <p>{note.text}</p>
            {note.id === "badgerforge" && <Benchmark />}
            <p>
              {note.contribution && note.contribution + " "}
              <a href={note.url}>{note.link}</a>
            </p>
          </div>
        </details>
      ))}
    </section>
  )
}
