import { Moon, Sun } from "lucide-react"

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

export function App() {
  return (
    <div className="personal-index">
      <header>
        <div className="flex items-center justify-between gap-2">
          <h1>{site.name}</h1>
          <ThemeToggle />
        </div>
        <p>{site.intro}</p>
        <p>
          I helped build a <a href="#badgerforge">coding agent</a> and a{" "}
          <a href="#mapreduce">MapReduce runtime</a>. I’ve also interned at{" "}
          <a href="#internships">Bio-Techne and AI Rudder</a>.
        </p>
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
      <main>
        <article id="badgerforge" aria-labelledby="feature">
          <h2 id="feature">Which tasks could our coding agent solve every time?</h2>
          <p>
            I fixed how our first <a href={site.badgerforge}>coding agent</a>{" "}
            parsed shell commands, ported it to LangGraph, and built tools to
            compare runs. Our final agent solved 58, 61 and 57 of the 89 tasks
            on Terminal-Bench 2.1. It passed 46 tasks all three times.
          </p>
          <p>
            On one task, the agent had 15 minutes to translate COBOL into Python.
            It ran 83 commands, dug through the compiler’s source code, and ran
            out of time before it wrote <code>program.py</code>. It passed on
            the second try and timed out again on the third.
          </p>
          <Benchmark />
        </article>
        <article id="mapreduce" aria-labelledby="restarts">
          <h2 id="restarts">Why I run word count twice</h2>
          <p>
            I worked on failure recovery in our{" "}
            <a href={site.mapreduce}>Python MapReduce runtime</a>. My{" "}
            <a href={`${site.mapreduce}/blob/main/test_health_check.sh#L230-L270`}>
              restart test
            </a>{" "}
            runs word count, restarts a worker, then runs word count again.
            The first job would pass and the second would fail.
          </p>
          <p>
            The worker came back with the same name, so the coordinator kept
            sending work over a dead gRPC connection. I changed the{" "}
            <a href={`${site.mapreduce}/blob/main/master.py#L61-L76`}>
              registration code
            </a>{" "}
            to close the old connection when the worker returned.
          </p>
        </article>
        <section aria-labelledby="internships">
          <h2 id="internships">Internships</h2>
          <p>
            At <strong>Bio-Techne</strong>, I built a web app that 50+ scientists
            used to analyze research data. The Celery service I wrote cut the
            median wait for a job to start from 12 minutes to 4.
          </p>
          <p>
            At <strong>AI Rudder</strong>, I used LoRA to fine-tune Llama 3.1 8B
            for customer service. On the same set of conversations, the model
            made the right tool call 61% of the time out of the box, 68% with
            better prompts, and 80% after fine-tuning.
          </p>
        </section>
        <EngineeringNotes />
      </main>
      <footer>
        {site.status} <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </div>
  )
}

export default App
