# UpTask MERN App · Frontend

🌐 [uptask.4hmartin.com](https://uptask.4hmartin.com)

**React · TypeScript · Vite · Tailwind CSS · React Query**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![React Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?logo=reactquery&logoColor=white)

UpTask is a project and task management app (think a lightweight Kanban board) built with the MERN stack. This repository contains the **frontend** (React SPA). It consumes the UpTask REST API (Node + Express + TypeScript + MongoDB/Mongoose), which lives in a separate backend repository.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Environment variables](#environment-variables)
- [Application routes](#application-routes)
- [Roles and permissions](#roles-and-permissions)
- [Project structure](#project-structure)
- [Architecture notes](#architecture-notes)
- [API endpoints consumed](#api-endpoints-consumed)
- [Author](#author)

---

## Features

### Authentication
- Account registration with email confirmation via a **6-digit code**
- Request a new confirmation code
- Login with **JWT** (stored in `localStorage` and attached to every request by an Axios interceptor)
- Forgot password / reset password flow (validate code, then set a new password)
- Protected routes: unauthenticated users are redirected to the login page

### Projects
- Dashboard listing every project you manage or belong to, with a **Manager** / **Team Member** badge
- Create, edit and delete projects
- Deleting a project requires **password confirmation**

### Tasks
- Kanban-style board with five columns: *pending*, *on hold*, *in progress*, *under review* and *completed*
- **Drag and drop** tasks between columns (powered by dnd-kit) with an optimistic UI update
- Change the status from the task detail modal as well
- Create, view, edit and delete tasks through modals driven by the URL
- Task **change log** showing which user moved the task to which status

### Notes
- Add notes to any task
- Only the author of a note can delete it

### Team
- Search users by email and add them to a project
- Remove members from a project

### Profile
- Update name and email
- Change password

---

## Tech stack

| Category | Technology |
| --- | --- |
| UI library | [React 19](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Build tool | [Vite](https://vite.dev/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) + PostCSS + Autoprefixer |
| Routing | [React Router DOM 7](https://reactrouter.com/) |
| Server state | [TanStack Query (React Query) 5](https://tanstack.com/query) + Devtools |
| Forms | [React Hook Form](https://react-hook-form.com/) |
| Validation / typing | [Zod 4](https://zod.dev/) |
| HTTP client | [Axios](https://axios-http.com/) |
| Accessible UI primitives | [Headless UI](https://headlessui.com/) |
| Icons | [Heroicons](https://heroicons.com/) |
| Drag and drop | [dnd-kit](https://dndkit.com/) |
| Notifications | [React Toastify](https://fkhadra.github.io/react-toastify/) |
| PIN input | [@chakra-ui/pin-input](https://v2.chakra-ui.com/docs/components/pin-input) |
| Linting | ESLint + typescript-eslint + react-hooks + react-refresh |

---

## Environment variables

Vite only exposes variables prefixed with `VITE_`. Create a `.env.local` file in the project root (it is already git-ignored through the `*.local` rule):

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the UpTask REST API, including the `/api/v1` prefix | `http://localhost:4000/api/v1` |

---

## Application routes

### Public (auth layout)

| Path | View |
| --- | --- |
| `/auth/login` | Sign in |
| `/auth/register` | Create an account |
| `/auth/confirm-account` | Confirm account with the 6-digit code |
| `/auth/request-code` | Request a new confirmation code |
| `/auth/forgot-password` | Request a password-reset code |
| `/auth/new-password` | Validate the code and set a new password |
| `*` | 404 – Page not found |

### Private (app layout, requires a valid JWT)

| Path | View |
| --- | --- |
| `/` | Dashboard – list of projects |
| `/projects/create` | Create a project |
| `/projects/:projectId` | Project details and task board |
| `/projects/:projectId/edit` | Edit a project |
| `/projects/:projectId/team` | Manage the project team |
| `/profile` | Edit profile |
| `/profile/password` | Change password |

### Modals driven by query params

Task and team modals are controlled through the URL, so they can be opened, closed and shared as links:

| Query param | Opens |
| --- | --- |
| `?newTask=true` | Create task modal |
| `?viewTask=<taskId>` | Task details (status, change log, notes) |
| `?editTask=<taskId>` | Edit task modal |
| `?addMember=true` | Add team member modal |
| `?deleteProject=<projectId>` | Delete project confirmation (dashboard) |

---

## Roles and permissions

| Action | Manager | Team member |
| --- | :---: | :---: |
| View project and tasks | ✅ | ✅ |
| Change task status (drag and drop / select) | ✅ | ✅ |
| Add and view notes | ✅ | ✅ |
| Delete own notes | ✅ | ✅ |
| Create tasks | ✅ | ❌ |
| Edit / delete tasks | ✅ | ❌ |
| Manage contributors (add / remove members) | ✅ | ❌ |
| Edit / delete the project | ✅ | ❌ |

The frontend hides the actions a user is not allowed to perform, and the backend enforces the same rules.

---

## Project structure

```text
.
├── index.html
├── vite.config.ts            # Vite config + "@" alias → ./src
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── tsconfig.json             # Project references (app + node)
├── tsconfig.app.json
├── tsconfig.node.json
├── vercel.json               # SPA fallback for Vercel
└── src/
    ├── main.tsx              # Entry point, QueryClientProvider
    ├── router.tsx            # Route definitions
    ├── index.css             # Tailwind directives
    ├── api/                  # Axios calls grouped by domain
    │   ├── AuthAPI.ts
    │   ├── ProfileAPI.ts
    │   ├── ProjectAPI.ts
    │   ├── TaskAPI.ts
    │   ├── NoteAPI.ts
    │   └── TeamAPI.ts
    ├── components/
    │   ├── auth/             # New password form and token input
    │   ├── notes/            # AddNoteForm, NoteDetail, NotesPanel
    │   ├── profile/          # ProfileForm, Tabs
    │   ├── projects/         # ProjectForm, EditProjectForm, DeleteProjectModal
    │   ├── tasks/            # TaskList, TaskCard, DropTask, task modals and forms
    │   ├── team/             # AddMemberModal, AddMemberForm, SearchResult
    │   ├── ErrorMessage.tsx
    │   ├── Logo.tsx
    │   ├── NavMenu.tsx
    │   └── Spinner.tsx
    ├── hooks/
    │   └── useAuth.ts        # Authenticated user query
    ├── layouts/
    │   ├── AppLayout.tsx     # Private area (auth guard + header/footer)
    │   ├── AuthLayout.tsx    # Public auth pages
    │   └── ProfileLayout.tsx # Profile tabs
    ├── lib/
    │   └── axios.ts          # Axios instance + JWT request interceptor
    ├── locales/
    │   └── index.ts          # Task status labels
    ├── types/
    │   └── index.ts          # Zod schemas and inferred TypeScript types
    ├── utils/
    │   ├── policies.ts       # Permission helpers (e.g. isManager)
    │   └── utils.ts          # Date formatting
    └── views/
        ├── 404/
        ├── auth/
        ├── profile/
        ├── projects/
        └── DashboardView.tsx
```

The `@` import alias points to `src/` (configured in `vite.config.ts` and `tsconfig.app.json`), e.g. `import { useAuth } from "@/hooks/useAuth.ts"`.

---

## Architecture notes

- **Server state with React Query.** Every request goes through `useQuery` / `useMutation`. Mutations invalidate the relevant query keys (`user`, `projects`, `project`, `editProject`, `task`, `projectTeam`) so the UI stays in sync with the API.
- **Optimistic updates.** Dragging a task to another column updates the cached project immediately with `setQueryData` and then confirms with the API.
- **Runtime validation with Zod.** API responses are parsed with `safeParse` against the schemas in `src/types/index.ts`, and TypeScript types are inferred from the same schemas, keeping a single source of truth.
- **Forms with React Hook Form.** Validation rules live next to each field and the form components (`ProjectForm`, `TaskForm`) are shared between create and edit flows.
- **Authentication.** On login the JWT is saved in `localStorage` under `AUTH_TOKEN`. The Axios request interceptor in `src/lib/axios.ts` adds it as a `Bearer` token. `AppLayout` calls `useAuth()` and redirects to `/auth/login` if the user cannot be loaded; logging out removes the token and invalidates the `user` query.
- **URL-driven modals.** Modals read their state from the query string via `useLocation`, which makes them linkable and keeps the browser back button useful.
- **Layouts.** `AppLayout` (private), `AuthLayout` (public) and `ProfileLayout` (profile tabs) wrap their routes using React Router's `<Outlet />`.

---

## API endpoints consumed

All paths are relative to `VITE_API_URL`. Every endpoint except those under *Public* requires the `Authorization: Bearer <token>` header.

### Auth

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/create-account` | Public | Register a user |
| POST | `/auth/confirm-account` | Public | Confirm account with a token |
| POST | `/auth/request-code` | Public | Request a new confirmation token |
| POST | `/auth/login` | Public | Authenticate and receive a JWT |
| POST | `/auth/forgot-password` | Public | Send a password-reset token |
| POST | `/auth/validate-token` | Public | Validate a reset token |
| POST | `/auth/update-password/:token` | Public | Set a new password using a token |
| GET | `/auth/user` | Private | Get the authenticated user |
| PUT | `/auth/profile` | Private | Update name and email |
| POST | `/auth/update-password` | Private | Change the current password |
| POST | `/auth/check-password` | Private | Verify the current password |

### Projects

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/projects` | Create a project |
| GET | `/projects` | List the user's projects |
| GET | `/projects/:id` | Get a project (with its tasks) |
| PUT | `/projects/:id` | Update a project |
| DELETE | `/projects/:id` | Delete a project |

### Tasks

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/projects/:projectId/tasks` | Create a task |
| GET | `/projects/:projectId/tasks` | List project tasks |
| GET | `/projects/:projectId/tasks/:taskId` | Get a task (with change log and notes) |
| PUT | `/projects/:projectId/tasks/:taskId` | Update a task |
| DELETE | `/projects/:projectId/tasks/:taskId` | Delete a task |
| POST | `/projects/:projectId/tasks/:taskId/status` | Update a task status |

### Notes

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/projects/:projectId/tasks/:taskId/notes` | Create a note |
| GET | `/projects/:projectId/tasks/:taskId/notes` | List task notes |
| DELETE | `/projects/:projectId/tasks/:taskId/notes/:noteId` | Delete a note |

### Team

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/projects/:projectId/team/find` | Find a user by email |
| GET | `/projects/:projectId/team` | List team members |
| POST | `/projects/:projectId/team` | Add a member |
| DELETE | `/projects/:projectId/team/:userId` | Remove a member |

---

## Author

**Heber Martin Rodriguez** · [4hmartin.com](https://4hmartin.com/)

UpTask is a practice project built while learning the MERN stack with TypeScript.
