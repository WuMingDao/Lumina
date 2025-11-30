<div align="center">
  <h1>🎯 LuminaOJ</h1>
  <p><strong>A Modern Online Judge System</strong></p>
  <p>Making problem creation simple</p>

  <p>
    <img src="https://img.shields.io/badge/version-0.0.0-blue" alt="Version">
    <img src="https://img.shields.io/badge/license-MIT-green" alt="License">
    <img src="https://img.shields.io/badge/PRs-welcome-brightgreen" alt="PRs Welcome">
  </p>
</div>

---

## About

LuminaOJ is a feature-complete Online Judge system built with modern web technologies. It provides a clean interface for problem management, code evaluation, and contest organization.

## Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | React 19, Vite 7, TypeScript, React Router, shadcn/ui |
| **Backend** | NestJS, TypeScript, Prisma, PostgreSQL |
| **Judge** | Docker sandbox, BullMQ |
| **Infrastructure** | pnpm workspace, Docker Compose, Nginx |

## Features

- **Problem Management**: Create, edit, and organize problems with Markdown support
- **Code Evaluation**: Secure sandbox execution for C, C++, Java, Python, JavaScript
- **Contest System**: ACM/OI/IOI scoring modes with real-time leaderboards
- **User System**: Three-tier permissions (User/Manager/Root)
- **Internationalization**: English, Simplified Chinese, Traditional Chinese

## Documentation

### Development

| Document | Description |
|----------|-------------|
| [Project Overview](docs/plans/00-project-overview.md) | Tech stack and architecture overview |
| [Technical Decisions](docs/architecture/technical-decisions.md) | ADRs for major decisions |
| [Development Log](docs/logs/development-log.md) | Progress and daily updates |

### Phase Prompts

| Phase | Version | Document |
|-------|---------|----------|
| 0 | v0.0.1 | [Project Initialization](docs/prompts/phase-00-initialization.md) |
| 1 | v0.1.0 | [User Module MVC](docs/prompts/phase-01-user-module.md) |
| 2 | v0.2.0 | [Problem Module](docs/prompts/phase-02-problem-module.md) |
| 3 | v0.3.0 | [Judge Service](docs/prompts/phase-03-judge-service.md) |
| 4 | v0.4.0 | [Frontend Core](docs/prompts/phase-04-frontend-core.md) |
| 5 | v0.5.0 | [Submission System](docs/prompts/phase-05-submission-system.md) |
| 6 | v0.6.0 | [Contest System](docs/prompts/phase-06-contest-system.md) |
| 7 | v0.7.0 | [Admin Features](docs/prompts/phase-07-admin-features.md) |
| 8 | v0.8.0 | [i18n and Polish](docs/prompts/phase-08-i18n-polish.md) |
| 9 | v0.9.0 | [Testing and Optimization](docs/prompts/phase-09-testing-optimization.md) |
| 10 | v1.0.0 | [Production Release](docs/prompts/phase-10-production-release.md) |

## Quick Start

```bash
# Clone the repository
git clone https://github.com/your-org/luminaoj.git
cd luminaoj

# Install dependencies
pnpm install

# Start development servers
pnpm dev
```

## Project Structure

```
luminaoj/
├── apps/
│   ├── web/              # React frontend
│   ├── api/              # NestJS backend
│   └── judge/            # Judge service
├── packages/
│   ├── types/            # Shared TypeScript types
│   ├── database/         # Prisma schema
│   ├── utils/            # Shared utilities
│   └── i18n/             # Internationalization
├── docker/               # Docker configurations
├── docs/                 # Documentation
│   ├── plans/            # Development plans
│   ├── prompts/          # AI development prompts
│   ├── logs/             # Development logs
│   ├── architecture/     # Architecture docs
│   └── api/              # API documentation
└── scripts/              # Build/deploy scripts
```

## Development Progress

| Phase | Status | Version |
|-------|--------|---------|
| Project Setup | 🟡 In Progress | v0.0.1 |
| User Module | ⬜ Planned | v0.1.0 |
| Problem Module | ⬜ Planned | v0.2.0 |
| Judge Service | ⬜ Planned | v0.3.0 |
| Frontend Core | ⬜ Planned | v0.4.0 |
| Submission System | ⬜ Planned | v0.5.0 |
| Contest System | ⬜ Planned | v0.6.0 |
| Admin Features | ⬜ Planned | v0.7.0 |
| i18n and Polish | ⬜ Planned | v0.8.0 |
| Testing | ⬜ Planned | v0.9.0 |
| Production | ⬜ Planned | v1.0.0 |

## Contributing

We welcome contributions! Please see our contributing guide (coming soon).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful components
- [NestJS](https://nestjs.com/) for the robust backend framework
- [Prisma](https://www.prisma.io/) for the excellent ORM

---

<div align="center">
  <p>Made with ❤️ by the LuminaOJ Team</p>
</div>
