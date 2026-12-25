import { useEffect, type ReactNode } from "react"
import { Minus, Moon, Plus, Sun } from "lucide-react"

import { Benchmark } from "@/components/benchmark"
import { EngineeringNotes } from "@/components/engineering-notes"
import { useTheme } from "@/components/theme-provider"
import { site } from "@/content"

function ThemeToggle() {
  const { setTheme } = useTheme()
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Toggle dark mode"
      onClick={() =>
        setTheme(
          document.documentElement.classList.contains("dark") ? "light" : "dark"
        )
      }
    >
      <Sun className="dark:hidden" size={17} aria-hidden />
      <Moon className="hidden dark:block" size={17} aria-hidden />
    </button>
  )
}

function Entry({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <details id={id}>
      <summary>
        <span className="entry-title">{title}</span>
        <span className="entry-description">{description}</span>
        <Plus aria-hidden="true" className="expand" size={16} />
        <Minus aria-hidden="true" className="collapse-entry" size={16} />
      </summary>
      <div className="entry-body">{children}</div>
    </details>
  )
}

export function App() {
  // Keep links to projects and individual notes useful when entries start closed.
  useEffect(() => {
    function revealSection() {
      const target = document.getElementById(window.location.hash.slice(1))
      if (!target) return
      const entry = target.closest("details")
      if (entry) entry.open = true
      target.scrollIntoView()
    }

    revealSection()
    window.addEventListener("hashchange", revealSection)
    return () => window.removeEventListener("hashchange", revealSection)
  }, [])

  return (
    <div className="personal-index">
      <header>
        <div className="flex items-center justify-between gap-2">
          <h1>{site.name}</h1>
          <ThemeToggle />
        </div>
        <p>{site.intro}</p>
        <nav aria-label="Contact and résumé">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Canyang-Zhao-Resume.pdf"
          >
            Résumé
          </a>
        </nav>
      </header>
      <main id="notes">
        <section aria-labelledby="projects">
          <h2 id="projects">Projects</h2>
          <Entry
            id="badgerforge"
            title="BadgerForge"
            description="A coding agent that works in a terminal"
          >
            <p id="feature">
              My team built <a href={site.badgerforge}>BadgerForge</a> for a
              coding competition. Give it a task in plain English and it uses a
              terminal to read files, edit code and test its work.
            </p>
            <p>
              I fixed how our first agent read shell commands and ported it to
              LangGraph. I tested both versions on the same ten tasks and built
              tools to compare runs task by task.
            </p>
            <p>
              Our final agent solved 58 of 89 tasks on its first run of
              Terminal-Bench 2.1 and 57 on its third. That one-point difference
              hid 21 changes. The agent failed 11 tasks it had solved before and
              solved 10 it had missed.
            </p>
            <Benchmark />
            <p>
              One task gave the agent 15 minutes to translate a COBOL program
              into Python. It ran 83 commands and read the compiler’s source,
              but never wrote the Python file. It passed on the second try and
              timed out again on the third.
            </p>
            <EngineeringNotes project="BadgerForge" />
          </Entry>
          <Entry
            id="mapreduce"
            title="MapReduce"
            description="Splitting one job across many workers"
          >
            <p>
              My team built a{" "}
              <a href={site.mapreduce}>Python implementation of MapReduce</a>.
              Say you want to count every word in a large set of files. Each
              worker counts words in its own slice of the data. A second pass
              combines those counts into one total per word.
            </p>
            <p>
              I wanted the job to survive a worker crash. I added a heartbeat so
              each worker checks in every five seconds. After 15 seconds of
              silence, the coordinator puts that worker’s unfinished tasks back
              in the queue for the others to pick up.
            </p>
            <div id="restarts" className="note">
              <h3>Why I run word count twice</h3>
              <p>
                A worker could restart, check in and still fail its next job. It
                came back with the same name, so the coordinator kept sending
                work over a dead gRPC connection.
              </p>
              <p>
                I changed the{" "}
                <a href={`${site.mapreduce}/blob/main/master.py#L61-L76`}>
                  registration code
                </a>{" "}
                to close that connection so the next job gets a fresh one. My{" "}
                <a
                  href={`${site.mapreduce}/blob/main/test_health_check.sh#L230-L270`}
                >
                  regression test
                </a>{" "}
                runs word count, restarts a worker, then runs word count again.
                The first run alone would have missed the bug.
              </p>
            </div>
          </Entry>
          <Entry
            id="lancedb"
            title="LanceDB"
            description="Fixes to an open-source vector database"
          >
            <p>
              <a href={site.lancedb}>LanceDB</a> lets you search by similarity.
              For example, you can start with one image and find others like it.
              The team merged my fixes to how the Java client retries writes and
              how the Python client passes data to PyTorch.
            </p>
            <EngineeringNotes project="LanceDB" />
          </Entry>
        </section>

        <section aria-labelledby="internships">
          <h2 id="internships">Internships</h2>
          <Entry
            id="bio-techne"
            title="Bio-Techne"
            description="Research software for 50+ scientists"
          >
            <p>
              I built a web app and Python API to replace a commercial analysis
              tool at Bio-Techne. More than 50 scientists used it to filter
              research candidates and decide which ones to test next.
            </p>
            <p>
              Scientists were waiting a median of 12 minutes just for an
              analysis to start. I built a background service with Celery that
              tracked each job, retried failures and kept workloads separate.
              The median wait fell to 4 minutes.
            </p>
            <p>
              I also trained an XGBoost model to rank the shortlist using past
              results and feedback from scientists. On experiments the model
              hadn’t seen, its top pick succeeded 70% of the time, up from a 50%
              baseline.
            </p>
          </Entry>
          <Entry
            id="ai-rudder"
            title="AI Rudder"
            description="A language model for customer support"
          >
            <p>
              At AI Rudder, I trained a customer support model to decide when to
              call a tool, which one to use and what information to send. Take
              order tracking, for example. “How do I track an order?” might only
              need instructions. “Where’s my order?” calls for a lookup.
            </p>
            <p>
              I generated pairs of conversations where a small change in wording
              changed the right action. I checked the training data for invalid
              arguments and duplicates, then fine-tuned Llama 3.1 8B with LoRA.
            </p>
            <p>
              I tested each version on the same conversations, all held out of
              training. The base model got 61% of tool calls right. Better
              prompts brought that to 68%. Fine-tuning took it to 80%.
            </p>
          </Entry>
        </section>
      </main>
      <footer>{site.status}</footer>
    </div>
  )
}

export default App
