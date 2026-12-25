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
            description="Testing our coding agent on 89 tasks"
          >
            <p id="feature">
              I fixed how our <a href={site.badgerforge}>coding agent</a> parsed
              shell commands, ported it to LangGraph, and built tools to compare
              runs. On Terminal-Bench 2.1, it solved 58 tasks on the first run,
              61 on the second and 57 on the third. It solved 46 every time.
            </p>
            <Benchmark />
            <p>
              The agent had 15 minutes to translate a COBOL program into Python.
              It ran 83 commands and read the compiler’s source, but never wrote{" "}
              <code>program.py</code>. It passed on the second try and timed out
              again on the third.
            </p>
            <EngineeringNotes project="BadgerForge" />
          </Entry>
          <Entry
            id="mapreduce"
            title="MapReduce"
            description="Why I run word count twice"
          >
            <p id="restarts">
              I wrote a{" "}
              <a
                href={`${site.mapreduce}/blob/main/test_health_check.sh#L230-L270`}
              >
                test
              </a>{" "}
              for our <a href={site.mapreduce}>Python MapReduce runtime</a> that
              runs word count, restarts a worker, then runs word count again.
              Only the second job failed.
            </p>
            <p>
              The worker came back with the same name, so the coordinator kept
              sending work over a dead gRPC connection. I changed the{" "}
              <a href={`${site.mapreduce}/blob/main/master.py#L61-L76`}>
                registration code
              </a>{" "}
              to close the old connection when the worker returned.
            </p>
          </Entry>
          <Entry
            id="lancedb"
            title="LanceDB"
            description="My fixes to the Python and Java clients"
          >
            <EngineeringNotes project="LanceDB" />
          </Entry>
        </section>

        <section aria-labelledby="internships">
          <h2 id="internships">Internships</h2>
          <Entry
            id="bio-techne"
            title="Bio-Techne"
            description="An analysis tool for 50+ scientists"
          >
            <p>
              I built a web app for analyzing research data. My Celery service
              cut the median wait for a job to start from 12 minutes to 4
              minutes.
            </p>
          </Entry>
          <Entry
            id="ai-rudder"
            title="AI Rudder"
            description="Teaching Llama to choose the right tool"
          >
            <p>
              I fine-tuned Llama 3.1 8B with LoRA for customer support. On the
              same set of conversations, it chose the right tool 61% of the time
              out of the box, 68% with better prompts, and 80% after
              fine-tuning.
            </p>
          </Entry>
        </section>
      </main>
      <footer>{site.status}</footer>
    </div>
  )
}

export default App
