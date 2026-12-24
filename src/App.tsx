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
        <p>{site.studies}</p>
        <p>{site.experience}</p>
        <p>
          Lately I’ve been experimenting with coding agents, contributing to{" "}
          <a href={site.lancedb}>LanceDB</a>, and building{" "}
          <a href={site.prepforge}>PrepForge</a> for my own interviews.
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
          <h2 id="feature">
            The missing <code>program.py</code>
          </h2>
          <p>
            We gave <a href={site.badgerforge}>BadgerForge</a>, our coding
            agent, 15 minutes to rewrite a COBOL program in Python. It ran 83
            commands and dug through the compiler’s source to see how it handled
            stray characters in a number. It never wrote the file.
          </p>
          <p>
            It passed on the next try. We ran all 89 Terminal-Bench tasks three
            times. Pick a square to compare attempts.
          </p>
          <Benchmark />
        </article>
        <EngineeringNotes />
      </main>
      <footer>
        {site.status} <a href={`mailto:${site.email}`}>{site.email}</a>
      </footer>
    </div>
  )
}

export default App
