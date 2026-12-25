import { site } from "@/content"

const notes = {
  BadgerForge: [
    {
      id: "backticks",
      title: "Three backticks inside a shell command",
      body: (
        <>
          When the agent wrote Markdown, our parser mistook the first code fence
          for the end of the command. After the fix, I replayed 55 old replies
          to check that they still produced the same commands.
        </>
      ),
      link: "Parser fix",
      url: "https://github.com/canyang25/BadgerForge/pull/34",
    },
    {
      id: "clock",
      title: "We tried reminding the agent about the clock",
      body: (
        <>
          Wrong answers went from 21 in 155 trials to 32 in the next 155. We
          added a time reminder and a final check together, so I can’t tell how
          much the reminder mattered on its own.
        </>
      ),
      link: "Experiment results",
      url: `${site.badgerforge}#3-what-we-tried`,
    },
  ],
  LanceDB: [
    {
      id: "retry",
      title: "A retry that could insert the same row twice",
      body: (
        <>
          An error can say “HTTP 429” after the server has already added a row.
          I let the Java client retry reads on that message. For writes, I only
          retry when LanceDB returns its own throttling code, <code>21</code>.
        </>
      ),
      link: "Pull request #5164",
      url: "https://github.com/lancedb/lancedb/pull/5164",
    },
    {
      id: "permutation",
      title: (
        <>
          The extra <code>[0]</code> in <code>perm[0][0]</code>
        </>
      ),
      body: (
        <>
          The Python docs said <code>perm[0]</code> gave you the first row. It
          gave you a list with one row in it. I changed the default to return
          the row so PyTorch could use it directly.
        </>
      ),
      link: "Pull request #5165",
      url: "https://github.com/lancedb/lancedb/pull/5165",
    },
  ],
}

export function EngineeringNotes({ project }: { project: keyof typeof notes }) {
  return notes[project].map((note) => (
    <div key={note.id} id={note.id} className="note">
      <h3>{note.title}</h3>
      <p>
        {note.body} <a href={note.url}>{note.link}</a>
      </p>
    </div>
  ))
}
