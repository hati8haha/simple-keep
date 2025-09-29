# Simple Keep

_A modern note-taking application_

A single-page application for creating and managing personal notes, built with modern web technologies.

**Live Demo**: [https://simple-keep.pages.dev/](https://simple-keep.pages.dev/)

## Features Implemented

- Create, view, and delete notes
- Responsive design for both desktop and mobile
- Modern and clean user interface
- Built with React and TypeScript
- Local data persistence

## Technical Implementation

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **State Management**: React Hooks
- **Dependencies**: `react`, `tailwindcss`, `lucide-react`

## Setup

### Requirements

- Node.js (v18+)
- pnpm

### Running the Application

```bash
# 1. Clone the repository
git clone https://haotingdev@bitbucket.org/haoting-dev/f2ebgk_haoting3462-gmail.com_cheng-haoting_2025.09.13.git
cd simple-keep

# 2. Install dependencies
pnpm install

# 3. Run the development server
pnpm dev
```

Then open your browser to `http://localhost:5173` (or the URL provided by Vite).

## Code Structure

```
src/
├───App.tsx             # Main application component
├───main.tsx            # React entry point
├───index.css           # Global styles
├───type.ts             # TypeScript type definitions
├───components/         # Reusable UI components
│   ├───NoteCard.tsx
│   ├───NoteCreator.tsx
│   └───ui/             # shadcn/ui components
├───hooks/
│   └───useNotes.ts     # Logic for note management
└───lib/
    └───utils.ts        # Utility functions
```
