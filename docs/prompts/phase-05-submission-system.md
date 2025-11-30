# Phase 5: Submission System (v0.5.0)

## Objective
Complete the submission flow with real-time status updates and result display.

## Prompt

```
Implement the complete submission system with real-time updates:

## Backend Enhancements (apps/api)

### 1. WebSocket Gateway
src/modules/gateway/
├── gateway.module.ts
├── submission.gateway.ts   # WebSocket for submission updates
└── gateway.guard.ts        # WS authentication

WebSocket events:
- submission:status - Real-time status updates
- submission:result - Final result notification

### 2. Submission Flow
1. User submits code via POST /submissions
2. API validates and creates submission record
3. API adds job to BullMQ queue
4. API returns submission ID immediately
5. Judge service processes submission
6. Judge service updates status via database
7. API broadcasts updates via WebSocket
8. Frontend receives real-time updates

### 3. Enhanced Submission Endpoints
POST   /submissions                  - Create submission
GET    /submissions/:id              - Get submission details
GET    /submissions/:id/status       - Get status only (polling fallback)
GET    /submissions                  - List submissions (with filters)
GET    /users/:id/submissions        - Get user's submissions
GET    /problems/:id/submissions     - Get problem's submissions
GET    /problems/:id/my-submissions  - Current user's submissions for problem

### 4. Submission Statistics
- Track acceptance rate per problem
- Track user statistics
- Track submission trends

### 5. Code Storage
Options:
a) Store in database (for small code)
b) Store in MinIO (for larger code)

Implement:
- Code compression
- Code size limits
- Code syntax detection

## Judge Service Enhancements (apps/judge)

### 1. Status Updates
Emit status updates at each stage:
- PENDING -> JUDGING (when picked up)
- JUDGING (update progress: "Running test case 3/10")
- JUDGING -> [FINAL_STATUS] (when complete)

### 2. Detailed Results
For each test case, record:
- Status (AC/WA/TLE/MLE/RE)
- Time used (ms)
- Memory used (KB)
- Output preview (first 100 chars if WA)
- Expected output preview (if authorized)

### 3. Special Judges (SPJ)
src/executor/special-judge/
├── spj.service.ts
├── spj.executor.ts
└── spj.types.ts

Support custom checkers for:
- Multiple correct answers
- Floating point comparison
- Partial scoring

## Frontend Implementation (apps/web)

### 1. Submission Form
src/components/submission/
├── SubmitForm.tsx
│   - Language selector
│   - Code editor (Monaco)
│   - Submit button with loading state
│   - Recent submissions quick view
├── SubmitButton.tsx
└── CodeTemplates.tsx

### 2. Real-time Status
src/components/submission/
├── SubmissionStatus.tsx
│   - Status badge with animation
│   - Progress indicator (test cases)
│   - Time/Memory display
├── SubmissionProgress.tsx
│   - Animated progress bar
│   - Current test case indicator
└── StatusBadge.tsx

### 3. Result Display
src/components/submission/
├── SubmissionResult.tsx
│   - Overall status
│   - Test case breakdown (if available)
│   - Code display
│   - Compile error display
├── TestCaseResult.tsx
│   - Individual test case status
│   - Time/Memory for each
│   - Diff viewer (for WA, if authorized)
└── CompileError.tsx

### 4. WebSocket Integration
src/lib/websocket/
├── socket.ts            # Socket.io client setup
├── useSubmissionSocket.ts
└── useSocketConnection.ts

### 5. Submission History
src/components/submission/
├── SubmissionList.tsx
├── SubmissionTable.tsx
├── SubmissionFilters.tsx
└── SubmissionStats.tsx

### 6. User Experience
- Optimistic UI updates
- Auto-retry on connection loss
- Fallback to polling if WS fails
- Toast notifications for results
- Keyboard shortcuts (Ctrl+Enter to submit)

## Code Editor Features

### 1. Monaco Editor Enhancements
src/components/editor/
├── CodeEditor.tsx
│   - Syntax highlighting per language
│   - Auto-completion
│   - Error markers (if compile error)
│   - Line numbers
│   - Minimap
├── EditorSettings.tsx
│   - Font size
│   - Tab size
│   - Theme selection
│   - Vim/Emacs mode
└── EditorShortcuts.tsx

### 2. Code Templates
- Provide starter templates per language
- Include common headers/imports
- Customizable by user

### 3. Local Storage
- Auto-save code in localStorage
- Restore on page refresh
- Per-problem code storage

## API Response Examples

### Submission Status Response
```json
{
  "id": "uuid",
  "status": "JUDGING",
  "progress": {
    "current": 3,
    "total": 10,
    "message": "Running test case 3/10"
  }
}
```

### Submission Result Response
```json
{
  "id": "uuid",
  "problemId": "uuid",
  "userId": "uuid",
  "language": "CPP",
  "status": "ACCEPTED",
  "score": 100,
  "time": 123,
  "memory": 4096,
  "createdAt": "ISO8601",
  "judgedAt": "ISO8601",
  "results": [
    {
      "testCaseId": "uuid",
      "status": "ACCEPTED",
      "time": 45,
      "memory": 3800
    },
    // ... more test cases
  ]
}
```

Git commits for this phase:
- "feat(api): implement WebSocket gateway for submissions"
- "feat(api): enhance submission endpoints"
- "feat(judge): add detailed status updates"
- "feat(judge): implement special judge support"
- "feat(web): create submission form with Monaco editor"
- "feat(web): add real-time submission status"
- "feat(web): implement WebSocket integration"
- "feat(web): add submission history and filters"
- "feat(web): enhance code editor features"
- "feat(web): add code auto-save to localStorage"
```

## Verification Checklist

- [ ] Code submission works end-to-end
- [ ] Real-time status updates via WebSocket
- [ ] Fallback polling works if WS fails
- [ ] All judge statuses display correctly
- [ ] Test case results show properly
- [ ] Compile errors are displayed
- [ ] Code editor saves to localStorage
- [ ] Language templates work
- [ ] Submission history loads correctly
- [ ] Filters work on submission list
- [ ] User stats update after submission
- [ ] Problem acceptance rate updates
