# Phase 0: Project Initialization (v0.0.1)

## Objective
Set up the monorepo structure with pnpm workspace, initialize all apps and packages with proper configurations.

## Prompt

```
Create a pnpm monorepo for LuminaOJ online judge system with the following structure:

1. Initialize pnpm workspace:
   - Create pnpm-workspace.yaml with apps/* and packages/*
   - Create root package.json with workspace scripts
   - Create root tsconfig.json with path aliases

2. Create apps/web (React Frontend):
   - Use Vite 7.x with React 19 + TypeScript template
   - Enable React Compiler
   - Configure path aliases (@/*)
   - Set up Tailwind CSS 4.x
   - Initialize shadcn/ui
   - Create basic folder structure: components/, pages/, hooks/, lib/, stores/

3. Create apps/api (NestJS Backend):
   - Initialize NestJS project with TypeScript
   - Configure path aliases
   - Set up basic module structure
   - Create health check endpoint

4. Create packages/types:
   - Shared TypeScript interfaces and types
   - Export user, problem, submission, contest types

5. Create packages/database:
   - Initialize Prisma
   - Create initial schema with User, Problem, Submission, Contest models
   - Configure database connection

6. Create packages/utils:
   - Shared utility functions
   - Date formatting, validation helpers

7. Create packages/i18n:
   - i18n configuration
   - Translation files for en, zh-CN, zh-TW

8. Configuration files:
   - .gitignore (node_modules, dist, .env, etc.)
   - .npmrc for pnpm settings
   - .editorconfig
   - .prettierrc
   - .eslintrc

Git commits for this phase:
- "chore: initialize pnpm workspace structure"
- "feat(web): scaffold React app with Vite 7 and React Compiler"
- "feat(api): scaffold NestJS application"
- "feat(packages): add shared types package"
- "feat(database): initialize Prisma with base schema"
- "feat(packages): add utils and i18n packages"
- "chore: add linting and formatting configuration"
```

## Expected Files

```
lumina/
├── pnpm-workspace.yaml
├── package.json
├── tsconfig.json
├── .gitignore
├── .npmrc
├── .prettierrc
├── .eslintrc.js
├── apps/
│   ├── web/
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   ├── tsconfig.json
│   │   ├── tailwind.config.ts
│   │   ├── components.json (shadcn)
│   │   └── src/
│   │       ├── main.tsx
│   │       ├── App.tsx
│   │       └── index.css
│   └── api/
│       ├── package.json
│       ├── tsconfig.json
│       ├── nest-cli.json
│       └── src/
│           ├── main.ts
│           └── app.module.ts
└── packages/
    ├── types/
    │   ├── package.json
    │   └── src/index.ts
    ├── database/
    │   ├── package.json
    │   └── prisma/schema.prisma
    ├── utils/
    │   ├── package.json
    │   └── src/index.ts
    └── i18n/
        ├── package.json
        └── locales/
            ├── en.json
            ├── zh-CN.json
            └── zh-TW.json
```

## Verification Checklist

- [ ] `pnpm install` completes without errors
- [ ] `pnpm --filter web dev` starts React dev server
- [ ] `pnpm --filter api start:dev` starts NestJS server
- [ ] TypeScript compiles without errors
- [ ] ESLint passes on all files
- [ ] Prettier formats correctly
