# Canyang Zhao’s personal site

A single-page personal index for [prestonzhao.me](https://prestonzhao.me/), built with React, TypeScript and Vite.

## Content

- Edit the introduction, current project, links and engineering notes in [src/content.ts](src/content.ts).
- Replace [public/resume.pdf](public/resume.pdf) to update the résumé download.
- [EngineeringNotes](src/components/engineering-notes.tsx) renders the expandable notes. The note with the ID `badgerforge` includes the interactive results.

## BadgerForge results

[Benchmark](src/components/benchmark.tsx) uses the three [submission CSVs](https://github.com/canyang25/BadgerForge/tree/v1.0-submission/eval/results). It groups tasks by whether they passed in each run. For example, `101` means the task passed in runs 1 and 3. Each position stays fixed as the reader switches views. The page makes no network requests for benchmark data.

To update the results, join the three `tool1x-*.csv` files by `task`, group by the ordered `reward` values and update the task counts. Check that each file contains the same set of unique tasks.

## Local preview

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open [the development server](http://127.0.0.1:5391/). Use `npm run build` to type-check and build, then `npm run preview` to inspect the production build.

## Deployment

[GitHub Actions](.github/workflows/deploy.yml) publishes pushes to `main` on GitHub Pages. Pushing a review branch leaves the live site unchanged.
