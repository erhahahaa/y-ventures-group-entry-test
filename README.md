# Y Ventures Group - Entry Test

A modern React application built with TanStack Router, TanStack Query, and Zustand demonstrating frontend development skills including data fetching, state management, and responsive UI design.

## Tech Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite 7
- **Routing:** TanStack Router (file-based routing)
- **Data Fetching:** TanStack Query (React Query)
- **State Management:** Zustand with persistence
- **Styling:** Tailwind CSS 4
- **UI Components:** shadcn/ui
- **Testing:** Vitest + React Testing Library
- **Linting/Formatting:** Biome
- **Runtime:** Bun

## Features

### Todo List (`/todos`)
- Add, toggle, and delete tasks
- Filter tasks by status (All, Pending, Completed)
- Persistent storage using localStorage via Zustand
- Clean, responsive UI with empty states

### Posts Browser (`/posts`)
- Browse posts with infinite scroll pagination
- Search posts by ID
- View post details with comments
- Data fetched from JSONPlaceholder API
- Loading skeletons and error handling

## Prerequisites

- [Bun](https://bun.sh/) (v1.0 or higher)
- Node.js 18+ (if not using Bun)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/erhahahaa/y-ventures-group-entry-test.git
cd y-ventures-group-entry-test
```

### 2. Install dependencies

```bash
bun install
```

### 3. Run the development server

```bash
bun run dev
```

The application will be available at `http://localhost:3000`.

## Available Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server on port 3000 |
| `bun run build` | Build for production |
| `bun run preview` | Preview production build locally |
| `bun run test` | Run tests with Vitest |
| `bun run lint` | Run Biome linter |
| `bun run format` | Format code with Biome |
| `bun run check` | Run Biome checks (lint + format) |

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── header.tsx      # App header with navigation
│   ├── challenge-card.tsx
│   └── applicant-detail-card.tsx
├── hooks/              # Custom React hooks
│   ├── use-posts.ts    # TanStack Query hooks for posts/comments
│   └── use-todos-store.ts  # Zustand store for todos
├── lib/                # Utility functions
├── providers/          # React context providers
│   ├── theme-provider.tsx
│   └── tanstack-query-provider.tsx
├── routes/             # File-based routes (TanStack Router)
│   ├── __root.tsx      # Root layout
│   ├── index.tsx       # Home page
│   ├── todos.tsx       # Todo list page
│   └── posts.tsx       # Posts browser page
├── __tests__/          # Test setup
├── types.ts            # TypeScript type definitions
├── constants.ts        # App constants
└── main.tsx            # Application entry point
```

## API Reference

This project uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock REST API:

- `GET /posts` - Fetch all posts (with pagination)
- `GET /posts/:id` - Fetch a single post
- `GET /comments?postId=:id` - Fetch comments for a post

## Testing

Run the test suite:

```bash
bun run test
```

Tests are written using Vitest and React Testing Library. Test files are located alongside their source files with `.test.ts` or `.test.tsx` extensions.

## Notes for Reviewers

### Architecture Decisions

1. **TanStack Router** - Chosen for its type-safe routing and file-based route generation, providing excellent DX and runtime performance.

2. **TanStack Query** - Used for server state management with built-in caching, pagination (infinite queries), and automatic background refetching.

3. **Zustand** - Lightweight state management for client-side state (todos) with localStorage persistence for data survival across sessions.

4. **shadcn/ui** - Provides accessible, customizable UI primitives that integrate seamlessly with Tailwind CSS.

### Key Implementation Highlights

- **Infinite Scroll**: Posts page implements intersection observer for seamless infinite loading
- **Optimistic UI**: Todo operations update the UI immediately with Zustand
- **Error Boundaries**: Comprehensive error handling with retry functionality
- **Loading States**: Skeleton loaders provide visual feedback during data fetching
- **Empty States**: User-friendly empty state components guide users when no data exists
- **Dark Mode**: Theme toggle with system preference detection

### Code Quality

- TypeScript strict mode enabled
- Biome for consistent linting and formatting
- Component-based architecture with clear separation of concerns
- Custom hooks encapsulate business logic
- Tests for critical functionality

## Applicant Details

- **Name:** Rahmat Hidayatullah
- **Email:** rahmat.zenta@gmail.com
- **GitHub:** [erhahahaa](https://github.com/erhahahaa)

## License

This project is created for evaluation purposes as part of the Y Ventures Group entry test.
