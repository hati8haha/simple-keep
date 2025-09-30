# Simple Keep

_A modern note-taking application_

A single-page application for creating and managing personal notes, built with modern web technologies.

**Live Demo**: [https://simple-keep-v2.pages.dev/](https://simple-keep-v2.pages.dev/)

## Features Implemented

- Create, view, and delete notes
- Rich text editor with support for:
  - Paragraphs
  - Unordered lists
  - Checklists
  - Images
- Responsive design for both desktop and mobile
- Modern and clean user interface
- Built with React and TypeScript
- Local data persistence

## Technical Implementation

- **Frontend**: React, TypeScript, Vite
- **Rich Editor**: Slate.js
- **Styling**: Tailwind CSS, shadcn/ui
- **State Management**: React Hooks
- **Dependencies**: `react`, `slate`, `slate-react`, `tailwindcss`, `lucide-react`

## Rich Editor

The rich text editor is built with [Slate.js](https://www.slatejs.org/), a powerful framework for building rich text editors. The editor supports the following block types:

- **Paragraph**: For normal text.
- **Unordered List**: For creating bulleted lists.
- **Checkbox List**: for creating task list.
- **Image**: For embedding images in your notes.

## Setup

### Requirements

- Node.js (v18+)
- pnpm

### Running the Application

```bash
# 1. Clone the repository
git clone https://haotingdev@bitbucket.org/haoting-dev/f2ecgk_haoting3462-gmail.com_cheng-haoting_2025.09.27.git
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
│   ├───editor/
│   │   ├───SlateEditor.tsx # Slate.js editor component
│   │   ├───Element.tsx     # Renders Slate.js elements
│   │   └───Toolbar.tsx     # Editor toolbar
│   └───ui/             # shadcn/ui components
├───hooks/
│   └───useNotes.ts     # Logic for note management
├───lib/
│   └───utils.ts        # Utility functions
└───slate/
    ├───types.ts        # Slate.js type definitions
    ├───utils.ts        # Slate.js utility functions
    ├───components/     # Components for Slate.js editor
    └───plugins/        # Slate.js plugins
```
