// Used by the page and by Vite's title, description and favicon.
export const site = {
  name: "Preston (Canyang) Zhao",
  initials: "PZ",
  role: "Master’s student at UW–Madison",
  status: "Seeking a Summer 2027 internship",
  intro:
    "I started out studying neuroscience because I wanted to understand AI. Now I build software and test how reliably AI agents can write it.",
  current: {
    name: "PrepForge",
    url: "https://canyang25.github.io/PrepForge/",
    description:
      "You can practice SQL and Python in your browser and come back to questions you missed.",
  },
  previous: "Previously at Bio-Techne, AI Rudder and Turning Green.",
  email: "canyang.zhao2@gmail.com",
  github: "https://github.com/canyang25",
  linkedin: "https://www.linkedin.com/in/preston-zhao",
}

export const notes = [
  {
    id: "badgerforge",
    project: "BadgerForge",
    title: "What a single benchmark score hides",
    text: "Our team ran BadgerForge on the same 89 Terminal-Bench 2.1 tasks three times. Each square is one task.",
    contribution:
      "I built tools for comparing runs, ported an earlier agent to LangGraph and fixed parser and runner bugs.",
    link: "Team write-up",
    url: "https://github.com/canyang25/BadgerForge/blob/v1.0-submission/docs/writeup.md",
  },
  {
    id: "mapreduce",
    project: "Mini-MapReduce",
    title: "What happens when a worker disappears?",
    text: "Reassigning the task was only half the problem. When the worker came back, its old gRPC connection could still be stale. I fixed the reconnect logic and tested whether the next job could finish.",
    link: "See the runtime",
    url: "https://github.com/canyang25/mapreduce-project",
  },
  {
    id: "lancedb",
    project: "LanceDB",
    title: "When is it safe to retry a request?",
    text: "After a timeout, a client can’t tell whether a write went through. I updated LanceDB’s Java client to retry throttled reads and writes, but limited timeout retries to reads.",
    link: "Read the merged change",
    url: "https://github.com/lancedb/lancedb/pull/5164",
  },
]
