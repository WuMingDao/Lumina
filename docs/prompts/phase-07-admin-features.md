# Phase 7: Admin Features (v0.7.0)

## Objective
Build comprehensive admin dashboard for system management and monitoring.

## Prompt

```
Implement Admin features for LuminaOJ:

## Backend (apps/api)

### 1. Database Schema Additions

Announcement model:
- id: String (UUID)
- title: String
- content: String (Markdown)
- priority: Enum (LOW, NORMAL, HIGH, URGENT)
- isPinned: Boolean
- isPublished: Boolean
- publishedAt: DateTime (optional)
- expiresAt: DateTime (optional)
- authorId: String (FK to User)
- createdAt: DateTime
- updatedAt: DateTime

SystemConfig model:
- id: String (UUID)
- key: String (unique)
- value: String (JSON serialized)
- description: String
- category: String
- updatedBy: String (FK to User)
- updatedAt: DateTime

AuditLog model:
- id: String (UUID)
- userId: String (FK to User)
- action: String
- resource: String
- resourceId: String
- details: Json
- ip: String
- userAgent: String
- createdAt: DateTime

### 2. Admin Module
src/modules/admin/
├── admin.module.ts
├── dashboard/
│   ├── dashboard.controller.ts
│   └── dashboard.service.ts
├── announcement/
│   ├── announcement.controller.ts
│   └── announcement.service.ts
├── config/
│   ├── config.controller.ts
│   └── config.service.ts
├── audit/
│   ├── audit.controller.ts
│   ├── audit.service.ts
│   └── audit.interceptor.ts
└── stats/
    ├── stats.controller.ts
    └── stats.service.ts

### 3. Admin API Endpoints

Dashboard:
GET    /admin/dashboard           - Dashboard overview
GET    /admin/stats/summary       - System statistics
GET    /admin/stats/submissions   - Submission trends
GET    /admin/stats/users         - User growth
GET    /admin/stats/problems      - Problem statistics

Announcements:
GET    /admin/announcements       - List all announcements
POST   /admin/announcements       - Create announcement
PUT    /admin/announcements/:id   - Update announcement
DELETE /admin/announcements/:id   - Delete announcement

System Config:
GET    /admin/config              - List all configs
PUT    /admin/config/:key         - Update config value
POST   /admin/config/reset/:key   - Reset to default

User Management:
GET    /admin/users               - List users (enhanced)
PUT    /admin/users/:id/role      - Change user role
PUT    /admin/users/:id/status    - Ban/unban user
POST   /admin/users/:id/reset-password - Reset password

Problem Management:
GET    /admin/problems            - List all problems
PUT    /admin/problems/:id/status - Publish/unpublish
POST   /admin/problems/bulk       - Bulk operations

Audit Logs:
GET    /admin/audit               - List audit logs
GET    /admin/audit/:id           - Get log details

Judge Management:
GET    /admin/judge/status        - Judge service status
GET    /admin/judge/queue         - Queue status
POST   /admin/judge/rejudge/:id   - Rejudge submission
POST   /admin/judge/rejudge/problem/:id - Rejudge all for problem

### 4. Dashboard Statistics
- Total users (by role)
- Total problems (by difficulty, visibility)
- Total submissions (today, this week, this month)
- Judge queue length
- Average judge time
- System health metrics
- Recent activity

### 5. Audit Logging
Log actions:
- User login/logout
- Permission changes
- Problem create/update/delete
- Contest create/update/delete
- User ban/unban
- System config changes
- Rejudge operations

## Frontend (apps/web)

### 1. Admin Layout
src/layouts/AdminLayout.tsx
- Sidebar navigation
- Breadcrumb
- Quick actions
- Notification center

### 2. Admin Pages
src/pages/admin/
├── Dashboard.tsx
├── users/
│   ├── UserList.tsx
│   └── UserDetail.tsx
├── problems/
│   ├── ProblemList.tsx
│   └── ProblemEdit.tsx
├── contests/
│   ├── ContestList.tsx
│   └── ContestEdit.tsx
├── announcements/
│   ├── AnnouncementList.tsx
│   └── AnnouncementEdit.tsx
├── judge/
│   ├── JudgeStatus.tsx
│   └── Rejudge.tsx
├── config/
│   └── SystemConfig.tsx
└── audit/
    └── AuditLogs.tsx

### 3. Dashboard Components
src/components/admin/
├── dashboard/
│   ├── StatCard.tsx
│   ├── SubmissionChart.tsx
│   ├── UserGrowthChart.tsx
│   ├── JudgeQueueStatus.tsx
│   ├── RecentActivity.tsx
│   └── SystemHealth.tsx
├── users/
│   ├── UserTable.tsx
│   ├── UserRoleSelect.tsx
│   ├── UserStatusToggle.tsx
│   └── UserActions.tsx
├── problems/
│   ├── ProblemAdminTable.tsx
│   ├── ProblemBulkActions.tsx
│   └── ProblemStatusToggle.tsx
├── announcements/
│   ├── AnnouncementTable.tsx
│   ├── AnnouncementForm.tsx
│   └── AnnouncementPreview.tsx
└── audit/
    ├── AuditTable.tsx
    ├── AuditFilters.tsx
    └── AuditDetail.tsx

### 4. Charts and Visualization
Use Recharts or Chart.js for:
- Line chart: Submissions over time
- Bar chart: Problems by difficulty
- Pie chart: Submissions by status
- Area chart: User growth

### 5. Bulk Operations
- Select multiple items
- Bulk status change
- Bulk delete (with confirmation)
- Export to CSV

### 6. Admin Route Guards
- Require MANAGER role minimum
- ROOT-only routes for sensitive operations
- Log all admin actions

Git commits for this phase:
- "feat(database): add Announcement, SystemConfig, AuditLog models"
- "feat(api): implement admin dashboard endpoints"
- "feat(api): add announcement management"
- "feat(api): implement system configuration"
- "feat(api): add audit logging system"
- "feat(api): implement admin user management"
- "feat(api): add rejudge functionality"
- "feat(web): create admin layout and navigation"
- "feat(web): implement admin dashboard"
- "feat(web): add admin user management pages"
- "feat(web): create announcement management"
- "feat(web): add audit log viewer"
- "feat(web): implement system config editor"
- "feat(web): add judge management interface"
```

## Verification Checklist

- [ ] Admin dashboard loads with statistics
- [ ] Charts display correctly
- [ ] User management CRUD works
- [ ] Role changes work correctly
- [ ] User ban/unban works
- [ ] Announcement CRUD works
- [ ] Announcement publish/unpublish works
- [ ] System config CRUD works
- [ ] Audit logs are recorded
- [ ] Audit log viewer works
- [ ] Rejudge functionality works
- [ ] Judge queue status displays
- [ ] Admin routes are protected
- [ ] ROOT-only features are restricted
