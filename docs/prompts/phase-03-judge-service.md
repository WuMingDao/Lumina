# Phase 3: Judge Service Foundation (v0.3.0)

## Objective
Implement the core judge service for secure code execution in isolated containers.

## Prompt

```
Implement the Judge service for LuminaOJ:

## Architecture Overview

The judge service runs as a separate NestJS application that:
1. Consumes submission jobs from a message queue (BullMQ)
2. Executes code in isolated Docker containers
3. Compares output with expected results
4. Reports results back to the main API

## Judge Service (apps/judge)

### 1. Create New NestJS App
Initialize apps/judge as a separate NestJS application:
- Dedicated to code execution
- Connects to Redis for job queue
- Connects to database for results

### 2. Module Structure
apps/judge/src/
├── main.ts
├── app.module.ts
├── judge/
│   ├── judge.module.ts
│   ├── judge.processor.ts      # BullMQ processor
│   ├── judge.service.ts        # Core judging logic
│   └── judge.types.ts
├── executor/
│   ├── executor.module.ts
│   ├── executor.service.ts     # Docker execution
│   ├── executor.factory.ts     # Language-specific executors
│   └── languages/
│       ├── base.executor.ts
│       ├── c.executor.ts
│       ├── cpp.executor.ts
│       ├── java.executor.ts
│       ├── python.executor.ts
│       └── javascript.executor.ts
├── sandbox/
│   ├── sandbox.module.ts
│   ├── sandbox.service.ts      # Container management
│   └── sandbox.config.ts       # Resource limits
└── result/
    ├── result.module.ts
    └── result.service.ts       # Result processing

### 3. Database Schema Updates (packages/database)

Submission model:
- id: String (UUID)
- problemId: String (FK)
- userId: String (FK)
- language: Enum (C, CPP, JAVA, PYTHON, JAVASCRIPT)
- code: String
- status: Enum (PENDING, JUDGING, ACCEPTED, WRONG_ANSWER,
               TIME_LIMIT_EXCEEDED, MEMORY_LIMIT_EXCEEDED,
               RUNTIME_ERROR, COMPILE_ERROR, SYSTEM_ERROR)
- score: Int (0-100 for partial scoring)
- time: Int (max time in ms)
- memory: Int (max memory in KB)
- compileMessage: String (optional)
- judgeResults: Json (array of test case results)
- createdAt: DateTime
- judgedAt: DateTime (optional)

SubmissionResult (embedded in judgeResults):
- testCaseId: String
- status: Enum
- time: Int
- memory: Int
- output: String (first N chars if wrong)

### 4. Docker Sandbox Setup

Create docker/runners/ with Dockerfiles for each language:
- docker/runners/c/Dockerfile
- docker/runners/cpp/Dockerfile
- docker/runners/java/Dockerfile
- docker/runners/python/Dockerfile
- docker/runners/javascript/Dockerfile

Each runner container should:
- Have minimal base image (Alpine/Debian slim)
- Include only necessary compiler/runtime
- Run as non-root user
- Have no network access
- Have resource limits (CPU, memory, processes)
- Have read-only filesystem except /tmp

### 5. Execution Flow

1. Submission created in main API
2. Job added to BullMQ queue
3. Judge service picks up job
4. For each test case:
   a. Create isolated container
   b. Copy code and input files
   c. Compile (if needed)
   d. Execute with time/memory limits
   e. Compare output
   f. Record result
5. Aggregate results and update submission
6. Clean up container

### 6. Security Measures

- Containers run with --security-opt=no-new-privileges
- Network disabled (--network=none)
- PID limits (--pids-limit=50)
- Memory limits enforced by cgroups
- CPU time limits with timeout
- Filesystem isolation with tmpfs
- System call filtering with seccomp
- No access to host filesystem

### 7. Configuration
apps/judge/src/config/
├── languages.config.ts
│   - Compile commands per language
│   - Run commands per language
│   - File extensions
│   - Default time/memory limits
└── sandbox.config.ts
    - Container resource limits
    - Timeout settings
    - Max output size

## Main API Updates (apps/api)

### 1. Submission Module
src/modules/submission/
├── submission.module.ts
├── submission.controller.ts
├── submission.service.ts
├── submission.repository.ts
└── dto/
    ├── create-submission.dto.ts
    └── submission-response.dto.ts

### 2. Queue Module
src/modules/queue/
├── queue.module.ts
├── queue.service.ts          # Add jobs to queue
└── queue.constants.ts

### 3. API Endpoints
POST   /submissions            - Submit code
GET    /submissions/:id        - Get submission result
GET    /submissions            - List user submissions
GET    /problems/:id/submissions - List problem submissions

Git commits for this phase:
- "feat(database): add Submission model"
- "feat(judge): scaffold judge service application"
- "feat(judge): implement executor service with Docker"
- "feat(judge): add language-specific executors"
- "feat(judge): implement sandbox security measures"
- "feat(judge): add BullMQ job processor"
- "feat(api): implement submission module"
- "feat(api): add queue service for job dispatch"
- "feat(docker): add runner images for all languages"
```

## Language Configurations

```typescript
// Example language config
const LANGUAGES = {
  CPP: {
    id: 'cpp',
    name: 'C++17',
    extension: '.cpp',
    compile: 'g++ -std=c++17 -O2 -o main main.cpp',
    run: './main',
    image: 'luminaoj/runner-cpp:latest',
    defaultTimeLimit: 1000,
    defaultMemoryLimit: 256 * 1024, // KB
  },
  PYTHON: {
    id: 'python',
    name: 'Python 3.11',
    extension: '.py',
    compile: null,
    run: 'python3 main.py',
    image: 'luminaoj/runner-python:latest',
    defaultTimeLimit: 2000,
    defaultMemoryLimit: 256 * 1024,
  },
  // ... other languages
};
```

## Verification Checklist

- [ ] Judge service starts and connects to queue
- [ ] Submissions are queued and processed
- [ ] C/C++ code compiles and executes correctly
- [ ] Java code compiles and executes correctly
- [ ] Python code executes correctly
- [ ] JavaScript code executes correctly
- [ ] Time limits are enforced
- [ ] Memory limits are enforced
- [ ] Compile errors are captured
- [ ] Runtime errors are captured
- [ ] Correct output is marked as ACCEPTED
- [ ] Wrong output shows WA with diff
- [ ] Containers are cleaned up after execution
- [ ] Multiple submissions can run concurrently
