# Phase 6: Contest System (v0.6.0)

## Objective
Implement a full-featured contest system with multiple modes and real-time leaderboards.

## Prompt

```
Implement the Contest system for LuminaOJ:

## Backend (apps/api)

### 1. Database Schema (packages/database)

Contest model:
- id: String (UUID)
- title: String
- slug: String (unique)
- description: String (Markdown)
- rules: String (Markdown)
- startTime: DateTime
- endTime: DateTime
- freezeTime: DateTime (optional, for scoreboard freeze)
- mode: Enum (ACM, OI, IOI, CUSTOM)
- visibility: Enum (PUBLIC, PRIVATE, PASSWORD)
- password: String (optional, hashed)
- allowRegistration: Boolean
- registrationDeadline: DateTime (optional)
- maxParticipants: Int (optional)
- createdBy: String (FK to User)
- createdAt: DateTime
- updatedAt: DateTime

ContestProblem model:
- id: String (UUID)
- contestId: String (FK)
- problemId: String (FK)
- label: String (A, B, C, ...)
- score: Int (for OI mode)
- order: Int
- color: String (optional, for display)

ContestParticipant model:
- id: String (UUID)
- contestId: String (FK)
- userId: String (FK)
- registeredAt: DateTime
- isVirtual: Boolean (virtual participation)
- virtualStartTime: DateTime (optional)

ContestSubmission model:
- id: String (UUID)
- contestId: String (FK)
- submissionId: String (FK to Submission)
- problemLabel: String
- score: Int
- penalty: Int (for ACM mode, in minutes)
- isFirstSolve: Boolean

ContestStanding model (cached leaderboard):
- id: String (UUID)
- contestId: String (FK)
- userId: String (FK)
- rank: Int
- totalScore: Int
- totalPenalty: Int
- solvedCount: Int
- problemResults: Json
- lastAcceptedAt: DateTime
- updatedAt: DateTime

### 2. Contest Module
src/modules/contest/
├── contest.module.ts
├── contest.controller.ts
├── contest.service.ts
├── contest.repository.ts
├── contest-problem.service.ts
├── contest-participant.service.ts
├── contest-standing.service.ts
└── dto/
    ├── create-contest.dto.ts
    ├── update-contest.dto.ts
    ├── contest-query.dto.ts
    ├── add-problem.dto.ts
    ├── register.dto.ts
    └── standing.dto.ts

### 3. Scoring Modes

ACM Mode:
- First accepted submission gets full score
- Time penalty: submission time + 20min * wrong submissions
- Sorted by: solved count DESC, penalty ASC

OI Mode:
- Partial scoring based on test cases passed
- No penalty for wrong submissions
- Sorted by: total score DESC

IOI Mode:
- Multiple submissions allowed
- Best score per problem counts
- Partial scoring
- Sorted by: total score DESC

### 4. API Endpoints

Contest CRUD:
GET    /contests                      - List contests
GET    /contests/:slug                - Get contest details
POST   /contests                      - Create contest (MANAGER+)
PUT    /contests/:id                  - Update contest (MANAGER+)
DELETE /contests/:id                  - Delete contest (MANAGER+)

Contest Problems:
GET    /contests/:id/problems         - List contest problems
POST   /contests/:id/problems         - Add problem (MANAGER+)
PUT    /contests/:id/problems/:label  - Update problem (MANAGER+)
DELETE /contests/:id/problems/:label  - Remove problem (MANAGER+)

Participation:
POST   /contests/:id/register         - Register for contest
DELETE /contests/:id/register         - Unregister
GET    /contests/:id/participants     - List participants
POST   /contests/:id/virtual          - Start virtual participation

Submissions:
POST   /contests/:id/submit           - Submit solution
GET    /contests/:id/submissions      - List contest submissions
GET    /contests/:id/my-submissions   - My submissions in contest

Standings:
GET    /contests/:id/standings        - Get leaderboard
GET    /contests/:id/standings/live   - WebSocket for live updates

### 5. Contest Status Logic
- UPCOMING: now < startTime
- RUNNING: startTime <= now <= endTime
- FROZEN: freezeTime <= now <= endTime (standings frozen)
- ENDED: now > endTime

### 6. Virtual Participation
- User can participate after contest ends
- Virtual timer starts from their start time
- Separate leaderboard for virtual participants

## Frontend (apps/web)

### 1. Pages
src/pages/contest/
├── ContestList.tsx
├── ContestDetail.tsx
├── ContestProblems.tsx
├── ContestProblem.tsx        # Problem with contest context
├── ContestSubmissions.tsx
├── ContestStandings.tsx
├── ContestRegister.tsx
└── ContestEditor.tsx         # Create/Edit (MANAGER+)

### 2. Components
src/components/contest/
├── ContestCard.tsx
├── ContestTable.tsx
├── ContestTimer.tsx          # Countdown/elapsed timer
├── ContestStatus.tsx         # Status badge
├── ContestProblemList.tsx
├── ContestProblemCard.tsx
├── ContestSubmitForm.tsx
├── StandingsTable.tsx        # Real-time leaderboard
├── StandingRow.tsx
├── ProblemCell.tsx           # Problem result in standings
├── FirstSolveBadge.tsx
├── ContestRegistration.tsx
├── VirtualParticipation.tsx
└── ContestEditor/
    ├── ContestForm.tsx
    ├── ProblemPicker.tsx
    └── ContestSettings.tsx

### 3. Real-time Updates
- WebSocket for standings updates
- Live submission status
- Real-time timer sync
- First solve notifications

### 4. Contest Timer
src/components/contest/ContestTimer.tsx
- Show countdown to start
- Show elapsed time during contest
- Show remaining time
- Visual warning when time running low
- Sync with server time

### 5. Standings Features
- Auto-refresh standings
- Highlight user's row
- First solve celebration (balloon/animation)
- Frozen period indicator
- Problem attempt visualization

Git commits for this phase:
- "feat(database): add Contest and related models"
- "feat(api): implement contest CRUD"
- "feat(api): add contest problem management"
- "feat(api): implement participant registration"
- "feat(api): add contest submission handling"
- "feat(api): implement standings calculation"
- "feat(api): add scoring modes (ACM, OI, IOI)"
- "feat(api): implement virtual participation"
- "feat(web): create contest list and detail pages"
- "feat(web): add contest problem view"
- "feat(web): implement contest registration"
- "feat(web): create real-time standings"
- "feat(web): add contest timer component"
- "feat(web): implement contest editor"
```

## Verification Checklist

- [ ] Contest CRUD works for managers
- [ ] Problem assignment to contests works
- [ ] User registration works
- [ ] Password-protected contests work
- [ ] Submissions during contest are recorded
- [ ] ACM scoring mode works correctly
- [ ] OI scoring mode works correctly
- [ ] Standings calculate correctly
- [ ] Real-time standings updates work
- [ ] Contest timer shows correctly
- [ ] Scoreboard freeze works
- [ ] Virtual participation works
- [ ] First solve tracking works
