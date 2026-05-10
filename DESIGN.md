# Design Document: Worknerve SvelteKit Migration

## 1. Overview
Worknerve is a centralized management system for tasks, servers, applications, and credentials. This document outlines the technical plan for migrating and extending the application using SvelteKit 5, Drizzle ORM (SQLite), and Better-Auth.

## 2. Database Schema (SQLite)

### User Table (Extended)
- `id`: primary key (from Better-Auth)
- `name`, `email`, `image`, etc. (from Better-Auth)
- `credentialPin`: text (hashed PIN for sensitive data access)
- `isCredentialLocked`: boolean (global lock for credentials)

### Tasks
- `id`: uuid primary key
- `userId`: references user.id
- `title`: text, not null
- `description`: text (optional)
- `priority`: integer (0: Low, 1: Medium, 2: High, 3: Critical)
- `status`: text (Pending, In Progress, Blocked, Completed, Cancelled)
- `createdAt`, `updatedAt`: timestamps

### Servers
- `id`: uuid primary key
- `userId`: references user.id
- `name`: text, not null
- `ip`: text
- `description`: text
- `createdAt`, `updatedAt`: timestamps

### Applications
- `id`: uuid primary key
- `userId`: references user.id
- `serverId`: references server.id (optional)
- `name`: text, not null
- `description`: text
- `logo`: text (URL/Path)
- `publicUrl`: text
- `port`: integer
- `createdAt`, `updatedAt`: timestamps

### Credentials
- `id`: uuid primary key
- `userId`: references user.id
- `serverId`: references server.id (optional)
- `applicationId`: references application.id (optional)
- `key`: text, not null
- `value`: text (encrypted/masked)
- `description`: text
- `createdAt`, `updatedAt`: timestamps

### Notes
- `id`: uuid primary key
- `userId`: references user.id
- `serverId`: references server.id (optional)
- `applicationId`: references application.id (optional)
- `title`: text, not null
- `content`: text (Markdown support)
- `createdAt`, `updatedAt`: timestamps

## 3. UI/UX Strategy (Tailwind CSS Bento Grid)

### Dashboard Layout
- **Tasks Widget**: Quick view of pending/high-priority tasks.
- **Server Metrics Widget**: Summary of managed servers.
- **Notes Widget**: Recent personal and project notes.
- **Quick Actions**: Buttons for common tasks (Add Server, Add Application).

### Security Components
- **PIN Modal**: Intercepts credential access, requires PIN verification.
- **Masked Content**: Credentials shown as `********` until unlocked.

## 4. Implementation Plan

1. **Phase 1: Database Setup**
   - Update `schema.ts` and `auth.schema.ts`.
   - Run `db:push` to apply changes.
   - Seed initial data (optional).

2. **Phase 2: Authentication & PIN Logic**
   - Add PIN management to user profile.
   - Implement PIN verification server-side (server actions).

3. **Phase 3: Core Features**
   - CRUD for Servers, Applications, and Tasks.
   - CRUD for Notes with entity linking.

4. **Phase 4: Bento Grid Dashboard**
   - Create the responsive dashboard layout.
   - Integrate widgets with live data.

5. **Phase 5: Refinement**
   - Add Markdown rendering for notes (`mdsvex`).
   - Final styling according to the "modern look" requirement.
