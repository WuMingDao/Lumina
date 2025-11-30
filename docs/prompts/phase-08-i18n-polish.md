# Phase 8: i18n and Polish (v0.8.0)

## Objective
Complete internationalization implementation, UI polish, and accessibility improvements.

## Prompt

```
Implement comprehensive i18n and polish the UI for LuminaOJ:

## Internationalization

### 1. Translation Structure
packages/i18n/locales/
├── en/
│   ├── common.json       # Common UI strings
│   ├── auth.json         # Login, register, etc.
│   ├── problem.json      # Problem-related strings
│   ├── submission.json   # Submission-related strings
│   ├── contest.json      # Contest-related strings
│   ├── user.json         # User profile strings
│   ├── admin.json        # Admin panel strings
│   ├── errors.json       # Error messages
│   └── validation.json   # Form validation messages
├── zh-CN/
│   └── ... (same structure)
└── zh-TW/
    └── ... (same structure)

### 2. Translation Keys

common.json:
- navigation (home, problems, contests, ranking, etc.)
- actions (submit, save, cancel, delete, edit, etc.)
- status (loading, error, success, etc.)
- time (ago, remaining, etc.)
- pagination
- search
- filters

auth.json:
- login form labels and buttons
- register form labels and buttons
- forgot password
- error messages

problem.json:
- difficulty levels
- problem metadata labels
- test case labels
- code editor labels

submission.json:
- status names (AC, WA, TLE, etc.)
- result labels
- submission table headers

contest.json:
- contest status
- registration labels
- standings labels
- timer labels

### 3. Frontend Integration
src/lib/i18n/
├── index.ts              # i18n configuration
├── LanguageDetector.ts   # Custom language detector
└── useTranslation.ts     # Custom hook wrapper

### 4. Language Switcher
src/components/common/LanguageSwitcher.tsx
- Dropdown with flag icons
- Persist selection in localStorage
- Update URL with lang parameter
- Support for language-specific routes

### 5. RTL Support (Optional Future)
- CSS logical properties
- Directional components
- Mirror layouts for RTL

## UI Polish

### 1. Loading States
src/components/ui/
├── Skeleton/
│   ├── ProblemListSkeleton.tsx
│   ├── ProblemDetailSkeleton.tsx
│   ├── SubmissionSkeleton.tsx
│   ├── ContestSkeleton.tsx
│   └── UserProfileSkeleton.tsx
├── LoadingOverlay.tsx
├── LoadingButton.tsx
└── LoadingPage.tsx

### 2. Error States
src/components/ui/
├── ErrorBoundary.tsx
├── ErrorPage.tsx
├── NotFound.tsx
├── Forbidden.tsx
├── ServerError.tsx
└── NetworkError.tsx

### 3. Empty States
src/components/ui/EmptyState/
├── EmptyState.tsx
├── NoProblems.tsx
├── NoSubmissions.tsx
├── NoContests.tsx
└── NoResults.tsx

### 4. Animations
src/lib/animations/
├── variants.ts           # Framer Motion variants
├── transitions.ts        # Transition presets
└── useAnimation.ts       # Animation hooks

Add animations for:
- Page transitions
- List item enter/exit
- Modal open/close
- Toast notifications
- Status changes
- Loading indicators

### 5. Toast Notifications
src/components/ui/Toast/
├── Toast.tsx
├── ToastProvider.tsx
└── useToast.ts

Toast types:
- Success (green)
- Error (red)
- Warning (yellow)
- Info (blue)
- Loading (spinner)

### 6. Confirmation Dialogs
src/components/ui/
├── ConfirmDialog.tsx
├── AlertDialog.tsx
└── PromptDialog.tsx

## Accessibility

### 1. Keyboard Navigation
- Focus management
- Skip to content link
- Tab order
- Keyboard shortcuts
- Focus trapping in modals

### 2. Screen Reader Support
- Proper ARIA labels
- Live regions for updates
- Status announcements
- Form error announcements

### 3. Visual Accessibility
- Sufficient color contrast
- Focus indicators
- Reduced motion support
- Text scaling support
- High contrast mode

### 4. Semantic HTML
- Proper heading hierarchy
- Landmark regions
- List structures
- Table headers

## Performance Polish

### 1. Code Splitting
- Route-based splitting
- Component lazy loading
- Dynamic imports for heavy components

### 2. Image Optimization
- Lazy loading images
- Responsive images
- Placeholder/blur-up

### 3. Data Fetching
- Request deduplication
- Prefetching on hover
- Stale-while-revalidate
- Optimistic updates

### 4. Bundle Optimization
- Tree shaking
- Vendor chunk splitting
- Compression

## Responsive Design

### 1. Breakpoints
- Mobile: 0-640px
- Tablet: 641-1024px
- Desktop: 1025px+

### 2. Mobile Optimizations
- Bottom navigation on mobile
- Touch-friendly targets
- Swipe gestures
- Mobile-first layouts

### 3. Print Styles
- Problem print view
- Contest standings print
- Submission print

Git commits for this phase:
- "feat(i18n): add complete English translations"
- "feat(i18n): add Simplified Chinese translations"
- "feat(i18n): add Traditional Chinese translations"
- "feat(web): implement language switcher"
- "feat(web): add loading skeletons"
- "feat(web): implement error boundaries and pages"
- "feat(web): add empty state components"
- "feat(web): implement page transitions"
- "feat(web): add toast notification system"
- "feat(web): improve keyboard navigation"
- "feat(web): add ARIA labels and screen reader support"
- "feat(web): implement responsive design improvements"
- "perf(web): add code splitting and lazy loading"
- "perf(web): optimize bundle size"
```

## Translation Sample

### en/common.json
```json
{
  "navigation": {
    "home": "Home",
    "problems": "Problems",
    "contests": "Contests",
    "ranking": "Ranking",
    "status": "Status",
    "login": "Login",
    "register": "Register"
  },
  "actions": {
    "submit": "Submit",
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit",
    "search": "Search",
    "filter": "Filter",
    "reset": "Reset"
  }
}
```

### zh-CN/common.json
```json
{
  "navigation": {
    "home": "首页",
    "problems": "题目",
    "contests": "比赛",
    "ranking": "排名",
    "status": "状态",
    "login": "登录",
    "register": "注册"
  },
  "actions": {
    "submit": "提交",
    "save": "保存",
    "cancel": "取消",
    "delete": "删除",
    "edit": "编辑",
    "search": "搜索",
    "filter": "筛选",
    "reset": "重置"
  }
}
```

### zh-TW/common.json
```json
{
  "navigation": {
    "home": "首頁",
    "problems": "題目",
    "contests": "比賽",
    "ranking": "排名",
    "status": "狀態",
    "login": "登入",
    "register": "註冊"
  },
  "actions": {
    "submit": "提交",
    "save": "儲存",
    "cancel": "取消",
    "delete": "刪除",
    "edit": "編輯",
    "search": "搜尋",
    "filter": "篩選",
    "reset": "重設"
  }
}
```

## Verification Checklist

- [ ] All UI strings are translatable
- [ ] English translations complete
- [ ] Simplified Chinese translations complete
- [ ] Traditional Chinese translations complete
- [ ] Language switching works
- [ ] Language persists across sessions
- [ ] Loading skeletons display correctly
- [ ] Error pages work
- [ ] Empty states display appropriately
- [ ] Page transitions are smooth
- [ ] Toast notifications work
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Responsive on all devices
- [ ] Performance metrics are acceptable
