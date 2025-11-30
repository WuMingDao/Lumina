# Phase 1: User Module MVC (v0.1.0)

## Objective
Implement complete user authentication and management system with MVC pattern.

## Prompt

```
Implement the User module for LuminaOJ with full MVC pattern:

## Backend (apps/api)

### 1. Database Schema (packages/database)
Update Prisma schema for User model:
- id: String (UUID)
- username: String (unique)
- email: String (unique)
- password: String (hashed)
- nickname: String (optional)
- avatar: String (optional)
- role: Enum (USER, MANAGER, ROOT)
- status: Enum (ACTIVE, BANNED, DELETED)
- bio: String (optional)
- createdAt: DateTime
- updatedAt: DateTime
- lastLoginAt: DateTime (optional)

### 2. DTOs (Data Transfer Objects)
Create in src/modules/user/dto/:
- create-user.dto.ts
- update-user.dto.ts
- login.dto.ts
- user-response.dto.ts

### 3. User Module Structure
src/modules/user/
├── user.module.ts
├── user.controller.ts
├── user.service.ts
├── user.repository.ts
└── dto/

### 4. Authentication Module
src/modules/auth/
├── auth.module.ts
├── auth.controller.ts
├── auth.service.ts
├── strategies/
│   ├── jwt.strategy.ts
│   └── local.strategy.ts
├── guards/
│   ├── jwt-auth.guard.ts
│   ├── roles.guard.ts
│   └── local-auth.guard.ts
└── decorators/
    ├── roles.decorator.ts
    └── current-user.decorator.ts

### 5. API Endpoints
POST   /auth/register     - Register new user
POST   /auth/login        - Login user
POST   /auth/refresh      - Refresh token
GET    /auth/profile      - Get current user profile
PUT    /auth/profile      - Update current user profile
GET    /users             - List users (MANAGER+)
GET    /users/:id         - Get user by ID
PUT    /users/:id         - Update user (MANAGER+)
DELETE /users/:id         - Delete user (ROOT only)

### 6. Validation & Security
- Use class-validator for DTO validation
- Hash passwords with bcrypt
- JWT tokens with access/refresh token pattern
- Rate limiting on auth endpoints

## Frontend (apps/web)

### 1. Pages
src/pages/
├── auth/
│   ├── Login.tsx
│   ├── Register.tsx
│   └── ForgotPassword.tsx
├── user/
│   ├── Profile.tsx
│   └── Settings.tsx
└── admin/
    └── UserManagement.tsx

### 2. Components
src/components/
├── auth/
│   ├── LoginForm.tsx
│   ├── RegisterForm.tsx
│   └── AuthGuard.tsx
└── user/
    ├── UserAvatar.tsx
    ├── UserCard.tsx
    └── UserTable.tsx

### 3. State Management
src/stores/
└── useAuthStore.ts (Zustand store for auth state)

### 4. API Client
src/lib/api/
├── client.ts (axios instance)
└── auth.ts (auth API calls)

### 5. Hooks
src/hooks/
├── useAuth.ts
├── useUser.ts
└── usePermission.ts

### 6. Router Setup
Configure React Router with:
- Public routes (login, register)
- Protected routes (profile, settings)
- Admin routes (user management)
- Route guards based on auth state

Git commits for this phase:
- "feat(database): add User model with auth fields"
- "feat(api): implement user repository and service"
- "feat(api): add user controller with CRUD endpoints"
- "feat(api): implement JWT authentication"
- "feat(api): add role-based authorization guards"
- "feat(web): create auth pages and forms"
- "feat(web): implement auth store and hooks"
- "feat(web): add protected route guards"
- "feat(web): create user management admin page"
```

## Expected API Responses

### Register Response
```json
{
  "user": {
    "id": "uuid",
    "username": "string",
    "email": "string",
    "role": "USER",
    "createdAt": "ISO8601"
  },
  "tokens": {
    "accessToken": "jwt",
    "refreshToken": "jwt"
  }
}
```

### Login Response
```json
{
  "user": {
    "id": "uuid",
    "username": "string",
    "email": "string",
    "role": "USER"
  },
  "tokens": {
    "accessToken": "jwt",
    "refreshToken": "jwt"
  }
}
```

## Verification Checklist

- [ ] User can register with username/email/password
- [ ] User can login and receive JWT tokens
- [ ] Protected routes require valid JWT
- [ ] Token refresh works correctly
- [ ] Role-based access control works
- [ ] User profile CRUD operations work
- [ ] Admin can manage users
- [ ] Passwords are properly hashed
- [ ] Input validation works on all endpoints
