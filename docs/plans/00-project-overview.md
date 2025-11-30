# LuminaOJ - Project Overview

## Project Name
**LuminaOJ** - A Modern Online Judge System

## Vision
An Online Judge system that makes problem creation simple, built with modern web technologies.

## Tech Stack

### Frontend
- **Framework**: React 19 with React Compiler
- **Build Tool**: Vite 7.x
- **Language**: TypeScript 5.x
- **Router**: React Router 7.x
- **UI Library**: shadcn/ui (Radix UI + Tailwind CSS)
- **State Management**: Zustand / React Query
- **Code Editor**: Monaco Editor
- **i18n**: react-i18next

### Backend
- **Framework**: NestJS 11.x
- **Language**: TypeScript 5.x
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Cache**: Redis
- **Message Queue**: BullMQ (Redis-based)
- **Object Storage**: MinIO
- **Authentication**: JWT + Passport

### DevOps
- **Monorepo**: pnpm workspace
- **Container**: Docker + Docker Compose
- **Reverse Proxy**: Nginx
- **Code Sandbox**: Isolated Docker containers per language

## Project Structure (Monorepo)

```
lumina/
├── apps/
│   ├── web/                 # React frontend
│   ├── api/                 # NestJS backend (API Gateway)
│   ├── judge/               # Judge service (code execution)
│   └── admin/               # Admin dashboard (optional)
├── packages/
│   ├── ui/                  # Shared UI components
│   ├── types/               # Shared TypeScript types
│   ├── utils/               # Shared utilities
│   ├── database/            # Prisma schema and client
│   └── i18n/                # Internationalization resources
├── docker/
│   ├── runners/             # Language-specific sandbox images
│   └── compose/             # Docker Compose configurations
├── docs/
│   ├── plans/               # Development plans
│   ├── prompts/             # AI prompts for development
│   ├── logs/                # Development logs
│   ├── architecture/        # Architecture diagrams
│   └── api/                 # API documentation
├── scripts/                 # Build and deployment scripts
├── pnpm-workspace.yaml
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Core Features

### 1. Problem Management
- CRUD operations for problems
- Markdown editor with preview
- Test case management
- Problem difficulty and tags
- Multi-language support

### 2. Code Evaluation
- Secure sandbox execution
- Multiple language support (C, C++, Java, Python, JavaScript)
- Real-time result feedback
- Custom time/memory limits
- Detailed error messages

### 3. Contest System
- Contest creation and management
- Real-time leaderboard
- Multiple scoring modes (ACM/OI)
- Contest statistics

### 4. User System
- Three-tier permission (USER/MANAGER/ROOT)
- JWT authentication
- User profiles and statistics
- Submission history

## Development Phases

| Phase | Version | Focus | Status |
|-------|---------|-------|--------|
| 0 | 0.0.1 | Project setup, Monorepo structure | Planned |
| 1 | 0.1.0 | Basic MVC - User CRUD | Planned |
| 2 | 0.2.0 | Problem module basics | Planned |
| 3 | 0.3.0 | Judge service foundation | Planned |
| 4 | 0.4.0 | Frontend core pages | Planned |
| 5 | 0.5.0 | Submission system | Planned |
| 6 | 0.6.0 | Contest system | Planned |
| 7 | 0.7.0 | Admin features | Planned |
| 8 | 0.8.0 | i18n and polish | Planned |
| 9 | 0.9.0 | Testing and optimization | Planned |
| 10 | 1.0.0 | Production release | Planned |

## Coding Standards

- **Comments**: English only
- **Commit Messages**: English, descriptive
- **Variable Naming**: camelCase for variables, PascalCase for components/classes
- **File Naming**: kebab-case for files, PascalCase for React components

## Internationalization

Supported languages:
- English (en) - Default
- Simplified Chinese (zh-CN)
- Traditional Chinese (zh-TW)
