import { site } from "@/content"

const notes = [
  {
    id: "january-31",
    project: "PrepForge",
    title: "One month after January 31",
    body: (
      <>
        If I miss a question on January 31 and schedule it for a month later, I
        expect to see it in February. Try that with JavaScript’s{" "}
        <code>setMonth()</code> in 2027 and you get March 3. PrepForge uses
        February 28, or the 29th in a leap year.
      </>
    ),
    link: "Review history",
    url: `${site.prepforge}#/history`,
  },
  {
    id: "permutation",
    project: "LanceDB",
    title: (
      <>
        The extra <code>[0]</code> in <code>perm[0][0]</code>
      </>
    ),
    body: (
      <>
        The Python docs said <code>perm[0]</code> gave you the first row. It
        gave you a list with one row in it. Easy enough to work around by hand,
        awkward when PyTorch is doing the indexing for you. I changed the
        default to return the row. For a batch of one, there’s still{" "}
        <code>take_offsets([0])</code>.
      </>
    ),
    link: "Pull request #5165",
    url: "https://github.com/lancedb/lancedb/pull/5165",
  },
  {
    id: "alert",
    project: "AutoSRE",
    title: "Keeping the answer out of an outage drill",
    body: (
      <>
        In one drill, the orders API slows from 200 ms to 1.5 seconds. The file
        that defines the alert also names the culprit, a misconfigured database
        connection pool. I strip that out, along with the fix and the list of
        metrics to check, before the agent sees the alert.
      </>
    ),
    link: "The test",
    url: "https://github.com/canyang25/AutoSRE/blob/main/tests/test_agent.py#L99-L111",
  },
  {
    id: "backticks",
    project: "BadgerForge",
    title: "Three backticks in the middle of a shell command",
    body: (
      <>
        A shell command that writes Markdown can have a code block inside
        another code block. Our parser stopped at the first set of backticks
        inside the command. After fixing it, I replayed 55 old replies to make
        sure we still got the same commands out of them.
      </>
    ),
    link: "Parser fix and examples",
    url: "https://github.com/canyang25/BadgerForge/pull/34",
  },
  {
    id: "mapreduce",
    project: "Mini-MapReduce",
    title: "Why I run word count twice",
    body: (
      <>
        Between runs I stop one of the workers and start it again. It registers
        under the same name, so the coordinator used to send the next job down a
        dead gRPC connection. Now it closes the old connection when the worker
        checks back in.
      </>
    ),
    link: "Restart test",
    url: "https://github.com/canyang25/mapreduce-project/blob/main/test_health_check.sh#L230-L270",
  },
  {
    id: "python",
    project: "PrepForge",
    title: "Should Python remember the last answer?",
    body: (
      <>
        Run a correct answer, delete the line that sets <code>out</code>, then
        run it again. If it still passes, you might be grading the previous
        answer. PrepForge keeps the Python download in the browser and starts
        each run with fresh variables.
      </>
    ),
    link: "Try a Python question",
    url: `${site.prepforge}#/tracks`,
  },
  {
    id: "lancedb",
    project: "LanceDB",
    title: "A retry that could insert the same row twice",
    body: (
      <>
        An error message can say “HTTP 429” even after the server has appended a
        row. I let the Java client retry a read on that message. For writes, I
        only retry when LanceDB returns its own throttling code, <code>21</code>
        .
      </>
    ),
    link: "Pull request #5164",
    url: "https://github.com/lancedb/lancedb/pull/5164",
  },
  {
    id: "clock",
    project: "BadgerForge",
    title: "We tried reminding the agent about the clock",
    body: (
      <>
        The agent gave 21 wrong answers in 155 trials. With a time reminder and
        a final check before submission, it gave 32 wrong answers in another 155
        trials. We added both at once, so I can’t tell how much difference the
        reminder made on its own.
      </>
    ),
    link: "Experiment results",
    url: `${site.badgerforge}#3-what-we-tried`,
  },
]

export function EngineeringNotes() {
  return (
    <section aria-labelledby="notes">
      <h2 id="notes">More notes</h2>
      {notes.map((note) => (
        <details key={note.id} id={note.id}>
          <summary>
            <span>{note.title}</span>
            <small>{note.project}</small>
          </summary>
          <p>
            {note.body} <a href={note.url}>{note.link}</a>
          </p>
        </details>
      ))}
    </section>
  )
}
