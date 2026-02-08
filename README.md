# AI Resume Screener

An AI-powered hiring assistant that parses resumes, matches candidates to job requirements, ranks applicants, and generates tailored interview questions — all powered by Google Gemini 2.5 Flash.

## Features

- **Resume Parsing** — Upload PDF resumes and get AI-extracted skills, experience, education, and contact information
- **Skill Matching** — AI compares candidate profiles against job requirements with a 0-100 match score and gap analysis
- **Candidate Ranking** — Rank all applicants for a position with AI-generated reasoning
- **Interview Questions** — Generate tailored technical, behavioral, and gap-probing questions per candidate
- **Side-by-Side Comparison** — Compare 2-3 candidates with AI-driven criteria analysis and recommendation
- **Pipeline Management** — Drag-and-drop Kanban board to move candidates through hiring stages
- **CSV Export** — Export candidate data for external use
- **Dark Mode** — Full light/dark theme support

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4.1 + shadcn/ui
- **AI:** Google Gemini 2.5 Flash via @google/genai SDK
- **Validation:** Zod + zod-to-json-schema for structured AI output
- **Charts:** Recharts
- **PDF Parsing:** pdf-parse (server-side)
- **File Upload:** react-dropzone
- **Drag & Drop:** @hello-pangea/dnd
- **Theming:** next-themes

## Getting Started

### Prerequisites

- Node.js 18+
- Google Gemini API key

### Installation

```bash
git clone <repo-url>
cd ai-resume-screener
npm install
```

### Environment Setup

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
ai-resume-screener/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout with nav and demo banner
│   ├── dashboard/page.tsx          # Stats and charts overview
│   ├── jobs/
│   │   ├── page.tsx                # Job listing
│   │   ├── new/page.tsx            # Create job posting
│   │   └── [id]/
│   │       ├── page.tsx            # Job detail with candidates
│   │       └── upload/page.tsx     # Resume upload
│   ├── candidates/[id]/page.tsx    # Candidate detail + match analysis
│   ├── compare/page.tsx            # Side-by-side comparison
│   └── api/
│       ├── parse-resume/route.ts   # PDF text extraction + AI parsing
│       ├── match/route.ts          # Skill matching
│       ├── rank/route.ts           # Candidate ranking
│       ├── interview-questions/route.ts  # Question generation
│       └── compare/route.ts        # Candidate comparison
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── navbar.tsx                  # Navigation bar
│   ├── job-form.tsx                # Job creation form
│   ├── candidate-table.tsx         # Sortable candidate table
│   ├── candidate-pipeline.tsx      # Drag-and-drop Kanban
│   ├── candidate-compare.tsx       # Comparison display
│   ├── match-analysis.tsx          # Match score visualization
│   ├── interview-questions.tsx     # Question cards
│   ├── resume-uploader.tsx         # PDF upload dropzone
│   └── theme-toggle.tsx            # Dark mode toggle
├── lib/
│   ├── gemini.ts                   # Gemini client singleton
│   ├── types.ts                    # TypeScript interfaces
│   ├── schemas.ts                  # Zod schemas for AI output
│   ├── hiring-store.tsx            # React Context store
│   ├── export.ts                   # CSV export utility
│   └── utils.ts                    # Shared utilities
└── data/seed/                      # Static seed data (3 jobs, 15 candidates)
```

## Demo Data

The app ships with seed data for an impressive first load:

- **3 Job Postings:** Senior Frontend Engineer, Backend Engineer, Product Manager
- **15 Candidates:** 5 per job with varied match scores (35-95), realistic experience
- **Pre-generated Interview Questions** for top candidates

## AI Endpoints

| Endpoint | Purpose |
|----------|---------|
| `POST /api/parse-resume` | Extract structured data from PDF resumes |
| `POST /api/match` | Score candidate-job fit (0-100) with gap analysis |
| `POST /api/rank` | Rank all candidates for a job with reasoning |
| `POST /api/interview-questions` | Generate 8-10 tailored interview questions |
| `POST /api/compare` | Compare 2-3 candidates with criteria table |

## Deployment

Deploy to Vercel:

```bash
vercel
```

Set the `GEMINI_API_KEY` environment variable in your Vercel project settings.

## Note

This is a demo application. All data is processed in-memory and resets when you leave the page. No data is stored or persisted.
