# Phase 4: Frontend Core Pages (v0.4.0)

## Objective
Build the main user-facing pages with proper layouts, navigation, and responsive design.

## Prompt

```
Implement the core frontend pages and components for LuminaOJ:

## Layout System

### 1. Base Layouts
src/layouts/
├── RootLayout.tsx        # Main layout with header/footer
├── AuthLayout.tsx        # Layout for auth pages (centered)
├── DashboardLayout.tsx   # Layout with sidebar for admin
└── ProblemLayout.tsx     # Split layout for problem solving

### 2. Header Component
src/components/layout/Header.tsx
- Logo and site name
- Navigation links (Problems, Contests, Status, Rank)
- User menu (profile, settings, logout)
- Language switcher (i18n)
- Theme toggle (light/dark)
- Mobile responsive hamburger menu

### 3. Footer Component
src/components/layout/Footer.tsx
- Copyright info
- Links (About, Contact, Terms, Privacy)
- Social links
- Language selector

## Core Pages

### 1. Home Page
src/pages/Home.tsx
- Hero section with tagline
- Quick stats (problems count, users, submissions)
- Recent problems
- Upcoming contests
- Announcements

### 2. Problem List Page
src/pages/problem/ProblemList.tsx
- Search bar
- Filter panel (difficulty, tags, status)
- Problem table with:
  - Problem ID and title
  - Difficulty badge
  - Tags
  - Acceptance rate
  - User's status (solved/attempted/unsolved)
- Pagination

### 3. Problem Detail Page
src/pages/problem/ProblemDetail.tsx
Split layout with:
Left panel (problem description):
  - Title and metadata
  - Description (Markdown)
  - Input/Output format
  - Sample cases
  - Hints
  - Tags
Right panel (code editor):
  - Language selector
  - Monaco Editor
  - Submit button
  - Run/Test button

### 4. Submission List Page
src/pages/submission/SubmissionList.tsx
- Filter by problem, user, language, status
- Submission table with:
  - Submission ID
  - Problem title
  - User
  - Language
  - Status (with color coding)
  - Time/Memory
  - Submit time
- Click to view details

### 5. Submission Detail Page
src/pages/submission/SubmissionDetail.tsx
- Submission metadata
- Status with test case breakdown
- Code display (syntax highlighted)
- Compile error message (if any)
- Test case results (for problem author)

### 6. User Profile Page
src/pages/user/Profile.tsx
- User avatar and info
- Statistics (solved, submissions, acceptance rate)
- Solved problems by difficulty
- Recent submissions
- Submission calendar/heatmap

### 7. Ranking Page
src/pages/Ranking.tsx
- User leaderboard
- Filter by time period
- Sort by solved count, rating
- Pagination

## UI Components with shadcn/ui

### 1. Install Required Components
npx shadcn@latest add button card input label select
npx shadcn@latest add table tabs dialog sheet dropdown-menu
npx shadcn@latest add badge avatar skeleton toast
npx shadcn@latest add form textarea separator
npx shadcn@latest add navigation-menu command popover

### 2. Custom Components
src/components/ui/
├── DataTable.tsx         # Generic data table with sorting/filtering
├── Pagination.tsx        # Pagination component
├── SearchInput.tsx       # Search with debounce
├── LoadingSpinner.tsx    # Loading indicator
├── EmptyState.tsx        # Empty state placeholder
├── ErrorBoundary.tsx     # Error boundary
└── ConfirmDialog.tsx     # Confirmation dialog

### 3. Code Editor Component
src/components/editor/
├── CodeEditor.tsx        # Monaco Editor wrapper
├── LanguageSelect.tsx    # Language dropdown
├── EditorToolbar.tsx     # Editor actions
└── EditorTheme.ts        # Custom editor themes

## State Management

### 1. Zustand Stores
src/stores/
├── useAuthStore.ts       # Auth state (from Phase 1)
├── useThemeStore.ts      # Theme preferences
├── useEditorStore.ts     # Editor state (language, code)
└── useUIStore.ts         # UI state (sidebar, modals)

### 2. React Query Setup
src/lib/query/
├── queryClient.ts        # Query client config
├── keys.ts               # Query key factories
└── hooks/
    ├── useProblems.ts
    ├── useProblem.ts
    ├── useSubmissions.ts
    └── useRanking.ts

## Routing

### 1. Route Configuration
src/routes/
├── index.tsx             # Route definitions
├── guards.tsx            # Route guards
└── lazy.tsx              # Lazy loaded components

### 2. Routes Structure
/                         - Home
/problems                 - Problem list
/problems/:slug           - Problem detail
/problems/:slug/submit    - Submit (same as detail)
/submissions              - Submission list
/submissions/:id          - Submission detail
/ranking                  - User ranking
/contests                 - Contest list (placeholder)
/user/:username           - User profile
/settings                 - User settings
/login                    - Login
/register                 - Register
/admin/*                  - Admin routes

## i18n Integration

### 1. Setup react-i18next
- Configure language detection
- Set up namespace loading
- Add language switcher component

### 2. Translation Files
packages/i18n/locales/
├── en/
│   ├── common.json
│   ├── problem.json
│   ├── submission.json
│   └── user.json
├── zh-CN/
│   └── ...
└── zh-TW/
    └── ...

## Theme System

### 1. Dark Mode Support
- Use Tailwind dark mode
- Store preference in localStorage
- Respect system preference
- Smooth transition animation

### 2. Theme Variables
Update CSS variables for:
- Background colors
- Text colors
- Border colors
- Accent colors
- Code editor theme

Git commits for this phase:
- "feat(web): implement layout system"
- "feat(web): add header and footer components"
- "feat(web): create home page"
- "feat(web): implement problem list page"
- "feat(web): add problem detail with code editor"
- "feat(web): create submission pages"
- "feat(web): add user profile page"
- "feat(web): implement ranking page"
- "feat(web): integrate React Query"
- "feat(web): add dark mode support"
- "feat(web): integrate i18n"
```

## Verification Checklist

- [ ] All pages render without errors
- [ ] Navigation works correctly
- [ ] Responsive design works on mobile
- [ ] Dark mode toggles correctly
- [ ] Language switching works
- [ ] Code editor loads and is functional
- [ ] Data fetching with loading states
- [ ] Error states are handled
- [ ] Empty states are shown appropriately
- [ ] Page transitions are smooth
