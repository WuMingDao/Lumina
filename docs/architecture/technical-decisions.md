# Technical Decisions

This document records significant technical decisions made during the development of LuminaOJ.

## Decision Record Format

Each decision follows the ADR (Architecture Decision Record) format:

- **Status**: Proposed | Accepted | Deprecated | Superseded
- **Context**: What is the issue that we're seeing that is motivating this decision?
- **Decision**: What is the change that we're proposing?
- **Consequences**: What becomes easier or more difficult to do?

---

## ADR-001: Monorepo with pnpm Workspace

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need to manage multiple packages (frontend, backend, shared libraries) in a single repository for easier development and deployment.

### Decision
Use pnpm workspace for monorepo management.

### Alternatives Considered
- npm workspaces: Less efficient, slower
- yarn workspaces: Good but pnpm is faster
- Turborepo: Additional complexity for our scale
- Nx: Overkill for our project size

### Consequences
- **Positive**: Fast installation, efficient disk usage, strict dependency management
- **Negative**: Team needs to learn pnpm if unfamiliar

---

## ADR-002: React 19 with React Compiler

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need a modern frontend framework that provides good performance and developer experience.

### Decision
Use React 19 with React Compiler enabled.

### Alternatives Considered
- Vue 3: Good but team more familiar with React
- Svelte: Less mature ecosystem
- Angular: Too opinionated, larger bundle
- Next.js: SSR not needed for our use case

### Consequences
- **Positive**: Automatic memoization, better performance, familiar ecosystem
- **Negative**: React Compiler is relatively new, may have edge cases

---

## ADR-003: Vite 7 as Build Tool

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need a fast, modern build tool for the React frontend.

### Decision
Use Vite 7 for frontend development and building.

### Alternatives Considered
- Create React App: Deprecated
- Webpack: Slower, more complex configuration
- Parcel: Less ecosystem support
- Rspack: Newer, less mature

### Consequences
- **Positive**: Fast HMR, modern ESM, simple configuration
- **Negative**: None significant

---

## ADR-004: NestJS for Backend

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need a robust backend framework that supports TypeScript and provides good architecture patterns.

### Decision
Use NestJS for the API backend and judge service.

### Alternatives Considered
- Express.js: Less structured, no built-in patterns
- Fastify: Faster but less ecosystem
- Hono: Newer, less enterprise features
- tRPC: Requires full-stack TypeScript, less flexible

### Consequences
- **Positive**: Modular architecture, dependency injection, TypeScript-first
- **Negative**: Learning curve for those unfamiliar with Angular-like patterns

---

## ADR-005: Prisma as ORM

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need a type-safe way to interact with the database that integrates well with TypeScript.

### Decision
Use Prisma as the ORM with PostgreSQL database.

### Alternatives Considered
- TypeORM: More complex, less type-safe
- Drizzle: Newer, less mature
- Sequelize: JavaScript-first, poor TypeScript support
- Raw SQL: No type safety

### Consequences
- **Positive**: Excellent type safety, great DX, auto-generated client
- **Negative**: Migration limitations, some complex queries need raw SQL

---

## ADR-006: PostgreSQL as Database

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need a reliable, performant database that supports complex queries.

### Decision
Use PostgreSQL as the primary database.

### Alternatives Considered
- MySQL: Less features, proprietary extensions
- MongoDB: Not suitable for relational data
- SQLite: Not suitable for production scale

### Consequences
- **Positive**: ACID compliance, JSON support, full-text search, extensible
- **Negative**: More resource-intensive than SQLite

---

## ADR-007: shadcn/ui for Components

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need a component library that is customizable and accessible.

### Decision
Use shadcn/ui (Radix UI + Tailwind CSS).

### Alternatives Considered
- Material UI: Heavy, opinionated styling
- Ant Design: Heavy, enterprise-focused
- Chakra UI: Good but less customizable
- Headless UI: Less components

### Consequences
- **Positive**: Full customization, accessible, copy-paste model
- **Negative**: Need to set up each component

---

## ADR-008: Docker-based Judge Sandbox

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need secure, isolated code execution for the judge system.

### Decision
Use Docker containers for sandboxed code execution.

### Alternatives Considered
- Firecracker: More complex, requires KVM
- gVisor: Additional layer of complexity
- Native sandboxing: Platform-specific, less secure

### Consequences
- **Positive**: Portable, well-understood, good isolation
- **Negative**: Overhead compared to native execution

---

## ADR-009: BullMQ for Job Queue

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need a reliable job queue for submission processing.

### Decision
Use BullMQ with Redis as the backend.

### Alternatives Considered
- RabbitMQ: More complex setup
- Amazon SQS: Cloud lock-in
- Kafka: Overkill for our scale

### Consequences
- **Positive**: Redis-based (already in stack), good features, active development
- **Negative**: Redis dependency

---

## ADR-010: Internationalization with react-i18next

**Date**: 2024-XX-XX
**Status**: Accepted

### Context
We need to support multiple languages (English, Simplified Chinese, Traditional Chinese).

### Decision
Use react-i18next for frontend internationalization.

### Alternatives Considered
- Format.js: More complex
- Lingui: Less React integration
- Custom solution: Reinventing the wheel

### Consequences
- **Positive**: Well-maintained, good React integration, namespace support
- **Negative**: Additional bundle size

---

<!-- Future decisions will be added here -->
