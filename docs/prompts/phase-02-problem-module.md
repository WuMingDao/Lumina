# Phase 2: Problem Module (v0.2.0)

## Objective
Implement problem management system with test cases, tags, and difficulty levels.

## Prompt

```
Implement the Problem module for LuminaOJ:

## Backend (apps/api)

### 1. Database Schema (packages/database)
Add to Prisma schema:

Problem model:
- id: String (UUID)
- title: String
- slug: String (unique, URL-friendly)
- description: String (Markdown)
- inputFormat: String
- outputFormat: String
- samples: Json (array of {input, output})
- hint: String (optional)
- source: String (optional)
- difficulty: Enum (EASY, MEDIUM, HARD)
- timeLimit: Int (milliseconds, default 1000)
- memoryLimit: Int (MB, default 256)
- isPublic: Boolean (default false)
- acceptedCount: Int (default 0)
- submissionCount: Int (default 0)
- authorId: String (FK to User)
- createdAt: DateTime
- updatedAt: DateTime

Tag model:
- id: String (UUID)
- name: String (unique)
- slug: String (unique)
- color: String (hex color)
- problemCount: Int (default 0)

ProblemTag (many-to-many):
- problemId: String
- tagId: String

TestCase model:
- id: String (UUID)
- problemId: String (FK)
- input: String
- expectedOutput: String
- isExample: Boolean (shown to users)
- score: Int (for partial scoring)
- order: Int

### 2. DTOs
src/modules/problem/dto/
- create-problem.dto.ts
- update-problem.dto.ts
- problem-query.dto.ts (filters, pagination)
- problem-response.dto.ts

src/modules/tag/dto/
- create-tag.dto.ts
- tag-response.dto.ts

src/modules/testcase/dto/
- create-testcase.dto.ts
- update-testcase.dto.ts

### 3. Module Structure
src/modules/problem/
├── problem.module.ts
├── problem.controller.ts
├── problem.service.ts
└── problem.repository.ts

src/modules/tag/
├── tag.module.ts
├── tag.controller.ts
├── tag.service.ts
└── tag.repository.ts

src/modules/testcase/
├── testcase.module.ts
├── testcase.controller.ts
├── testcase.service.ts
└── testcase.repository.ts

### 4. API Endpoints

Problems:
GET    /problems              - List problems (with filters)
GET    /problems/:slug        - Get problem by slug
POST   /problems              - Create problem (MANAGER+)
PUT    /problems/:id          - Update problem (MANAGER+)
DELETE /problems/:id          - Delete problem (MANAGER+)
POST   /problems/:id/publish  - Publish problem (MANAGER+)

Tags:
GET    /tags                  - List all tags
POST   /tags                  - Create tag (MANAGER+)
PUT    /tags/:id              - Update tag (MANAGER+)
DELETE /tags/:id              - Delete tag (MANAGER+)

Test Cases:
GET    /problems/:id/testcases      - List test cases (MANAGER+)
POST   /problems/:id/testcases      - Add test case (MANAGER+)
PUT    /testcases/:id               - Update test case (MANAGER+)
DELETE /testcases/:id               - Delete test case (MANAGER+)
POST   /problems/:id/testcases/bulk - Bulk import test cases

### 5. Features
- Pagination with cursor-based pagination
- Full-text search on title and description
- Filter by difficulty, tags, status
- Sort by difficulty, acceptance rate, submission count
- Markdown rendering with LaTeX support
- Test case file upload (zip with in/out files)

## Frontend (apps/web)

### 1. Pages
src/pages/
├── problem/
│   ├── ProblemList.tsx
│   ├── ProblemDetail.tsx
│   └── ProblemEditor.tsx (MANAGER+)
└── tag/
    └── TagList.tsx

### 2. Components
src/components/
├── problem/
│   ├── ProblemCard.tsx
│   ├── ProblemTable.tsx
│   ├── ProblemFilter.tsx
│   ├── ProblemForm.tsx
│   ├── ProblemPreview.tsx
│   ├── TestCaseEditor.tsx
│   ├── TestCaseUploader.tsx
│   ├── DifficultyBadge.tsx
│   └── SampleDisplay.tsx
├── tag/
│   ├── TagBadge.tsx
│   ├── TagSelector.tsx
│   └── TagManager.tsx
└── editor/
    ├── MarkdownEditor.tsx
    └── MarkdownPreview.tsx

### 3. API Client
src/lib/api/
├── problem.ts
├── tag.ts
└── testcase.ts

### 4. Hooks
src/hooks/
├── useProblem.ts
├── useProblems.ts
├── useTags.ts
└── useTestCases.ts

Git commits for this phase:
- "feat(database): add Problem, Tag, TestCase models"
- "feat(api): implement problem CRUD service"
- "feat(api): add problem controller with filters"
- "feat(api): implement tag management"
- "feat(api): add test case management with bulk import"
- "feat(web): create problem list page with filters"
- "feat(web): implement problem detail page"
- "feat(web): add problem editor for managers"
- "feat(web): implement test case editor"
```

## Verification Checklist

- [ ] Problem CRUD operations work
- [ ] Problem filtering by difficulty/tags works
- [ ] Pagination works correctly
- [ ] Search functionality works
- [ ] Tags can be managed
- [ ] Test cases can be added/edited/deleted
- [ ] Bulk test case import works
- [ ] Only managers can create/edit problems
- [ ] Public/private problem visibility works
- [ ] Markdown rendering works with LaTeX
