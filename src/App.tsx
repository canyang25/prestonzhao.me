import { Moon, Sun } from "lucide-react"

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
        <p className="byline">
          {site.role} · {site.status}
        </p>
      </header>
      <main>
        <div className="introduction">
          <p>{site.intro}</p>
          <p>
            My latest project is{" "}
            <a href={site.current.url}>{site.current.name}</a>.{" "}
            {site.current.description}
          </p>
        </div>
        <EngineeringNotes />
      </main>
      <footer>
        <p>{site.previous}</p>
        <nav aria-label="Contact and résumé">
          <a href={`mailto:${site.email}`}>Email</a>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Preston-Zhao-Resume.pdf"
          >
            Résumé
          </a>
        </nav>
      </footer>
    </div>
  )
}

export default App
