# Parvarish

A question-first parenting guide for children from 0 months to 10 years, built for Indian families.

Ask a question, get a short answer, and see the source it came from. No ads, no affiliate links, no
paid API, no accounts, nothing stored on a server.

**Live site:** https://ayanpoonawala98.github.io/parvarish/ (284 pages, static export)

## What is in here

- **Six age bands:** 0-12 months, 1-2, 2-4, 4-6, 6-8 and 8-10 years.
- **229 answers** to the questions parents actually ask, each with a citation, and a "get help now"
  block on the topics where delay is dangerous.
- **Reading guidance** per band: when to start, how long, how to do it, what to read, what to avoid.
- **Learning expectations** per band, each with an honest reality check about the normal spread.
- **40 games** with materials, rules, what each develops, and safety notes.
- **22 products** sold in India with INR prices checked on 16 December 2026, plus a "what not to buy"
  list.
- **Milestone checklists** from the CDC, with a save-on-your-device tracker.
- **15 languages** for children, with script, transliteration and browser speech playback.
- **Screen time, sleep, safety** sections built from WHO, IAP, NHS and AASM guidance.
- **A 100-feature list** with what is built, planned and deliberately rejected.
- **A source registry** with what each source covers, and the topics where no credible source was
  found.

## Where the content comes from

Every claim cites a source in `content/sources.ts`. The main ones:

| Source | Used for |
| --- | --- |
| WHO: physical activity, sedentary behaviour and sleep under 5 (2019); physical activity 2020; infant and young child feeding; child growth standards | Feeding, activity, sleep, growth |
| CDC Learn the Signs. Act Early. milestone pages (2025-2026) | Milestones from 2 months to 5 years |
| Indian Academy of Pediatrics: screen time and digital wellness (2021), toys and play (2021), growth charts, ACVIP immunisation schedule 2025 | India-specific screen limits, toys, growth, vaccines |
| NHS: fever, meningitis, dehydration, diarrhoea, cough, ear infections, choking, teething, sleep patterns | Health and first aid |
| AAP: literacy promotion (2024), safe sleep, discipline, bilingual children | Reading, sleep safety, behaviour |
| UNICEF India early childhood development | Positive parenting |
| ASHA, M-CHAT, ZERO TO THREE, Pathways.org | Speech, autism screening, play, milestones |
| Ministry of Education (NIPUN Bharat), ASER 2024 | School-age learning in India |
| BIS toy Quality Control Order 2020 | Toy safety and the ISI mark |

Where no credible source was found, the topic is published as a gap on `/sources` and any advice is
labelled **judgement call** on the page.

## What this site does not do

- It does not diagnose anything, including autism or ADHD.
- It does not use an AI service to write answers, because an invented milestone or dose is worse than
  no answer.
- It does not claim to be reviewed by a doctor. Nobody has reviewed it. Every answer shows its
  sources so a parent or clinician can check it.
- It is not medical advice and does not replace a paediatrician.

## Stack

- Next.js 15 (App Router) and TypeScript, static export (`output: 'export'`).
- No database, no server, no paid services. Content lives in `content/*.ts` as typed data, and every
  page is generated from it.
- Search runs in the browser over the bundled content. No API calls.
- Hand-written CSS with design tokens and a dark mode that follows the device.

## Running it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

To build for a GitHub Pages subpath:

```bash
NEXT_PUBLIC_BASE_PATH=/parvarish npm run build
```

## Project layout

```
content/            all content as typed data
  sources.ts        the source registry and published gaps
  bands.ts          the six age bands
  reading.ts        reading guidance per band
  learning.ts       learning expectations per band
  games.ts          the game library
  products.ts       products with prices and safety notes
  notToBuy.ts       what not to buy
  milestones.ts     CDC checkpoints and school-stage goals
  screenTime.ts     WHO/IAP limits and the IAP rules
  languages.ts      15 languages with words and speech codes
  questions/        the Q&A corpus, one file per band plus health
  features.ts       the 100-feature list
  compare.ts        competitive study
app/                pages, one folder per route
components/         search, milestone checklist, speech, source list
```

## Licence and use

Content is written for this project from the cited sources. Source documents remain the property of
their publishers. If you reuse anything, keep the citations.
