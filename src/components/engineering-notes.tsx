import { site } from "@/content"

const notes = {
  BadgerForge: [
    {
      id: "backticks",
      title: "Three backticks inside a shell command",
      body: (
        <>
          Our parser cut a command short when it saw three backticks inside the
          Markdown the agent was writing. I fixed it and replayed 55 saved
          replies to check that the commands we already handled stayed intact.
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
          We added a time reminder and a final check before submission. Wrong
          answers went from 21 to 32 across 155 trials per version. Since we
          changed both at once, we couldn’t isolate the effect of the reminder.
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
          A server can save a row and still send back an error that mentions
          HTTP 429. Retrying the write could insert a duplicate. I changed the
          Java client so it can retry reads on that message. It retries writes
          only when LanceDB explicitly reports throttling.
        </>
      ),
      link: "Pull request #5164",
      url: `${site.lancedb}/pull/5164`,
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
          When PyTorch asked for one example, the Python client returned a list
          containing that example. After skipping rows 0 through 2,{" "}
          <code>perm[0]</code> could still return row 0. I fixed both cases.
          PyTorch now gets row 3 directly, just as it would by iterating through
          the data.
        </>
      ),
      link: "Pull request #5165",
      url: `${site.lancedb}/pull/5165`,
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
