# Phase 9: Testing and Optimization (v0.9.0)

## Objective
Implement comprehensive testing suite and optimize performance for production.

## Prompt

```
Implement testing and optimization for LuminaOJ:

## Testing Strategy

### 1. Backend Unit Tests (apps/api)

Test Framework:
- Jest for test runner
- Supertest for HTTP testing
- Prisma mock for database

Test Structure:
apps/api/test/
├── unit/
│   ├── user/
│   │   ├── user.service.spec.ts
│   │   └── user.controller.spec.ts
│   ├── problem/
│   │   ├── problem.service.spec.ts
│   │   └── problem.controller.spec.ts
│   ├── submission/
│   │   ├── submission.service.spec.ts
│   │   └── submission.controller.spec.ts
│   └── contest/
│       ├── contest.service.spec.ts
│       └── contest.controller.spec.ts
├── integration/
│   ├── auth.e2e-spec.ts
│   ├── problem.e2e-spec.ts
│   ├── submission.e2e-spec.ts
│   └── contest.e2e-spec.ts
└── fixtures/
    ├── users.fixture.ts
    ├── problems.fixture.ts
    └── contests.fixture.ts

Test Coverage Goals:
- Services: 80%+ coverage
- Controllers: 70%+ coverage
- Guards and interceptors: 90%+ coverage

### 2. Backend Integration Tests

Database tests:
- Prisma operations
- Transaction handling
- Constraint validation

API tests:
- Full request/response cycle
- Authentication flow
- Authorization checks
- Error handling

### 3. Judge Service Tests (apps/judge)

apps/judge/test/
├── unit/
│   ├── executor.spec.ts
│   └── sandbox.spec.ts
├── integration/
│   ├── c.judge.spec.ts
│   ├── cpp.judge.spec.ts
│   ├── java.judge.spec.ts
│   ├── python.judge.spec.ts
│   └── javascript.judge.spec.ts
└── fixtures/
    ├── correct-solutions/
    ├── wrong-answers/
    ├── tle-solutions/
    └── mle-solutions/

Test scenarios:
- Correct solutions
- Wrong answers
- Time limit exceeded
- Memory limit exceeded
- Runtime errors
- Compile errors
- Edge cases

### 4. Frontend Unit Tests (apps/web)

Test Framework:
- Vitest for test runner
- React Testing Library
- MSW for API mocking

Test Structure:
apps/web/test/
├── unit/
│   ├── components/
│   │   ├── Button.test.tsx
│   │   ├── Form.test.tsx
│   │   └── ...
│   ├── hooks/
│   │   ├── useAuth.test.ts
│   │   └── ...
│   └── stores/
│       ├── authStore.test.ts
│       └── ...
├── integration/
│   ├── LoginFlow.test.tsx
│   ├── SubmissionFlow.test.tsx
│   └── ContestFlow.test.tsx
└── mocks/
    ├── handlers.ts
    └── server.ts

### 5. E2E Tests

Tool: Playwright

apps/web/e2e/
├── auth.spec.ts
├── problem.spec.ts
├── submission.spec.ts
├── contest.spec.ts
└── admin.spec.ts

Test scenarios:
- User registration and login
- Problem browsing and viewing
- Code submission flow
- Contest participation
- Admin operations

## Performance Optimization

### 1. Database Optimization

Indexes:
- Add composite indexes for common queries
- Add full-text search indexes
- Analyze query plans

Queries:
- Use select for specific fields
- Implement cursor pagination
- Use database aggregations
- Add query caching

### 2. Caching Strategy

Redis caching for:
- User sessions
- Problem data (with TTL)
- Contest standings (short TTL)
- Leaderboard rankings
- Rate limiting counters

Cache invalidation:
- Event-driven invalidation
- TTL-based expiration
- Manual cache clear in admin

### 3. API Optimization

Response optimization:
- Field selection (sparse fieldsets)
- Response compression (gzip/brotli)
- ETags for caching
- Pagination limits

Rate limiting:
- Per-endpoint limits
- User-based limits
- IP-based limits

### 4. Frontend Optimization

Bundle optimization:
- Code splitting by route
- Dynamic imports
- Tree shaking
- Minification

Runtime optimization:
- React.memo for expensive components
- useMemo/useCallback appropriately
- Virtual lists for long lists
- Image lazy loading

Network optimization:
- Service worker for caching
- Prefetching critical routes
- Request batching/deduplication

### 5. Judge Service Optimization

Container optimization:
- Pre-built images
- Container pooling
- Parallel test case execution

Resource management:
- Queue priority levels
- Auto-scaling workers
- Memory management

## Monitoring and Logging

### 1. Application Logging

Backend logging:
- Request/response logging
- Error logging with stack traces
- Performance logging
- Audit logging

Frontend logging:
- Error boundary reports
- Performance metrics
- User interaction events

### 2. Metrics Collection

Prometheus metrics:
- Request duration histogram
- Request count by endpoint
- Error rate
- Queue length
- Judge latency

### 3. Health Checks

Health endpoints:
- /health - Basic health
- /health/ready - Readiness
- /health/live - Liveness

Check components:
- Database connection
- Redis connection
- Queue status
- Judge service status

## CI/CD Setup

### 1. GitHub Actions

.github/workflows/
├── ci.yml           # Run tests on PR
├── build.yml        # Build and push images
└── deploy.yml       # Deploy to staging/production

CI Pipeline:
- Lint check
- Type check
- Unit tests
- Integration tests
- E2E tests
- Build artifacts

### 2. Pre-commit Hooks

- Lint staged files
- Type check
- Run related tests
- Commit message format

Git commits for this phase:
- "test(api): add user service unit tests"
- "test(api): add problem service unit tests"
- "test(api): add submission service unit tests"
- "test(api): add contest service unit tests"
- "test(api): add integration tests"
- "test(judge): add executor unit tests"
- "test(judge): add language-specific judge tests"
- "test(web): add component unit tests"
- "test(web): add hook tests"
- "test(e2e): add Playwright e2e tests"
- "perf(database): add indexes and optimize queries"
- "perf(api): implement Redis caching"
- "perf(api): add response compression and ETags"
- "perf(web): optimize bundle and implement code splitting"
- "feat(api): add Prometheus metrics"
- "feat(api): add health check endpoints"
- "ci: add GitHub Actions workflows"
```

## Test Commands

```bash
# Backend tests
pnpm --filter api test           # Unit tests
pnpm --filter api test:e2e       # Integration tests
pnpm --filter api test:cov       # Coverage report

# Judge tests
pnpm --filter judge test         # Unit tests
pnpm --filter judge test:e2e     # Judge integration tests

# Frontend tests
pnpm --filter web test           # Unit tests
pnpm --filter web test:e2e       # E2E tests

# All tests
pnpm test                        # Run all tests
pnpm test:cov                    # Coverage for all
```

## Verification Checklist

- [ ] Backend unit tests pass (80%+ coverage)
- [ ] Backend integration tests pass
- [ ] Judge service tests pass
- [ ] Frontend unit tests pass
- [ ] E2E tests pass
- [ ] Database indexes added
- [ ] Redis caching implemented
- [ ] API response times < 200ms
- [ ] Bundle size < 500KB (gzipped)
- [ ] Lighthouse score > 90
- [ ] Health checks work
- [ ] Metrics are collected
- [ ] CI pipeline runs successfully
