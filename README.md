# Canyang Zhao’s personal site

A single-page personal index for [prestonzhao.me](https://prestonzhao.me/), built with React, TypeScript and Vite.

## Content

- Edit the bio and links in [src/content.ts](src/content.ts). The introduction to PrepForge and the featured BadgerForge story live in [src/App.tsx](src/App.tsx).
- Replace [public/resume.pdf](public/resume.pdf) to update the résumé download.
- Add short notes to the list in [EngineeringNotes](src/components/engineering-notes.tsx). Each entry includes a link to the relevant code, experiment or demo.

## BadgerForge results

[Benchmark](src/components/benchmark.tsx) reads [local task data](src/benchmark-data.ts) from the three [submission CSVs](https://github.com/canyang25/BadgerForge/tree/v1.0-submission/eval/results). The tasks keep their positions when you switch runs. Hover to inspect a task, click or tap to keep it selected, or use the arrow keys. The combined view shows all three outcomes. Individual runs show the command count.

To refresh the data, join `tool1x-1.csv`, `tool1x-2.csv` and `tool1x-3.csv` by `task`. Check that each file has the same unique tasks, then copy each task’s `outcome` and `commands` in run order. Group by pass pattern, then sort by name within each group. The current files have 89 tasks, with 46 passing every run, 24 passing some runs and 19 passing none. The selected example is `cobol-modernization`.

## Local preview

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open [the development server](http://127.0.0.1:5391/). Use `npm run build` to type-check and build, then `npm run preview` to inspect the production build.

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) publishes pushes to `main` on GitHub Pages. Pushing a review branch leaves the live site unchanged.
