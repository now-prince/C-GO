# C QUEST — C Programming Exam Preparation App

A mobile-first, exam-oriented digital textbook for the **MCA FYIP Semester-I C Programming (CSL1010)** syllabus. Built with a clean, dark-mode developer documentation aesthetic and bundled local content—no login, backend, or external APIs required.

## Features

- **Complete Syllabus Coverage:** All 4 sections (A–D) and 24 topics in exact syllabus order.
- **Concise Exam-Ready Lessons:** Simple explanations, formal definitions, syntax, complete C11 programs with expected outputs, and quick revision notes.
- **Question Bank with Analogies:** Searchable and section-filterable Q&As, each ending with a memorable real-life analogy.
- **Quick Revision View:** Consolidated revision notes across all 24 topics with section filtering.
- **Local Progress Tracking:** Mark topics complete/incomplete, resume with **Continue Learning**, and persist progress in `localStorage` (with a confirmation-guarded reset).
- **Mobile-First & Accessible:** Collapsible navigation drawer, horizontal-scrolling syntax-highlighted code blocks with copy buttons, and reduced-motion support.

## Technology Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router v7**
- **Lucide React**

## Local Installation

```bash
npm install
```

## Development & Production Commands

```bash
# Start local development server
npm run dev

# Run TypeScript type checking
npm run typecheck

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Deployment (GitHub + Vercel)

1. Push this repository to GitHub (`main` branch).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects the **Vite** framework preset:
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. `vercel.json` is included so all React Router client-side routes (`/section/:id`, `/topic/:id`, `/questions`, `/revision`) work on direct load and page refresh. No environment variables are required.

## License

This project is licensed under the [MIT License](LICENSE).
