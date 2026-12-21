# Smart Task Manager

A responsive client-side task management web application built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. Create, edit, prioritize, filter, track, and delete tasks with real-time statistics, completion progress tracking, and shared CRUD validation.

---

## Features

- **Add Tasks (`components/TaskForm.tsx`)**: Create tasks with a required title, optional description, priority (`Low`, `Medium`, `High`), and optional due date. New tasks default to `Pending`, and the form resets after a successful submission.
- **Task Cards & Priority Indicators (`components/TaskCard.tsx`, `components/TaskList.tsx`)**:
  - Left-edge priority accent border and color-coded badges with indicator dots (`Low` emerald, `Medium` amber, `High` rose).
  - Status badges (`Pending`, `Completed`) and strikethrough styling for completed items.
  - Local-timezone due-date badges highlighting **Overdue** and **Today** tasks on pending items.
  - Tactile circular toggle button alongside **Edit**, **Mark Complete / Mark Pending**, and **Delete** controls.
- **Edit in Modal Dialog (`components/EditTaskModal.tsx`)**: Accessible dialog (`role="dialog"`, `aria-modal="true"`) supporting **Cancel**, **Escape**, and backdrop-click dismissal while preserving the task's `id` and `status`.
- **Statistics & Progress (`components/TaskStats.tsx`)**: Live **Total Tasks**, **Pending**, and **Completed** counts, an animated overall completion progress bar (`role="progressbar"`), and the exported `toggleTaskStatus` helper.
- **Status Filtering (`components/TaskFilter.tsx`)**: Segmented pill filters for **All**, **Pending**, and **Completed** with live count badges, `aria-pressed` state, and contextual empty states when no tasks match.
- **Shared Validation (`lib/validation.ts`)**: Rejects empty, whitespace-only, and fewer than 3-character titles, invalid priority/status values, and invalid calendar dates, with inline `role="alert"` messages and a dismissible error banner in `app/page.tsx` for handler-level guards.
- **Responsive Light & Dark UI**: Mobile-first layout that expands to a two-column desktop view with a sticky **Add New Task** form (`lg+`), Geist typography, and automatic light/dark color-scheme support.

---

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js `16.5.3` (App Router, Turbopack) |
| UI Library | React `19.3.1` |
| Language | TypeScript `^5` (`strict: true`) |
| Styling | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) |
| Linting | ESLint `^10` (`eslint-config-next` `16.5.3`) |
| Font | Geist & Geist Mono via `next/font/google` |

---

## Project Structure

```text
taskmanager/
├── app/
│   ├── globals.css          # Tailwind v4 theme variables and base font rules
│   ├── layout.tsx           # Root layout, Geist fonts, page metadata
│   └── page.tsx             # Main client page: state, CRUD handlers, filters, layout
├── components/
│   ├── EditTaskModal.tsx    # Modal dialog for editing an existing task
│   ├── TaskCard.tsx         # Task card UI with priority/due-date indicators & actions
│   ├── TaskFilter.tsx       # All / Pending / Completed filter control with count badges
│   ├── TaskForm.tsx         # Form for adding new tasks (default status: Pending)
│   ├── TaskList.tsx         # Card wrapper preserving TaskList props interface
│   └── TaskStats.tsx        # Stats cards, progress bar, and toggleTaskStatus helper
├── lib/
│   └── validation.ts        # Shared title, priority, status, and due-date validation
├── types/
│   └── task.ts              # Task and TaskFilter TypeScript types
├── next.config.ts           # Next.js configuration
├── package.json             # Dependencies and npm scripts
└── tsconfig.json            # Strict TypeScript config with @/* path alias
```

---

## Installation & Run Steps

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended) and `npm`

### 1. Navigate to the app directory and install dependencies
```bash
cd taskmanager
npm install
```

### 2. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Available scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server after `npm run build` |
| `npm run lint` | Run ESLint across the project |
| `npx tsc --noEmit` | Run strict TypeScript type-checking without emitting files |

---

## Testing Evidence

### Automated Checks Executed
The following static verification commands were run in `taskmanager/` and passed with exit code `0` (no errors or warnings):

- **`npx tsc --noEmit`** — Passed (`0` TypeScript errors under strict mode).
- **`npm run lint`** (`eslint`) — Passed (`0` errors, `0` warnings).
- **`npm run build`** (`next build`, Next.js `16.5.3` Turbopack):
  - Compiled successfully in `9.0s`
  - TypeScript check finished in `6.4s`
  - Generated static pages (`/` and `/_not-found`) in `317ms`

> **Note:** No automated unit or end-to-end test framework (e.g., Vitest, Jest, Playwright) is currently installed or configured in this repository.

### Suggested Manual Test Cases

**Success scenarios**
- Add a task with a 3+ character title and optional fields omitted → defaults to `Pending` and `Medium`, resets the form.
- Add a task with leading/trailing spaces, description, `High` priority, and a valid due date → trimmed values saved, priority accent & due-date badge rendered.
- Verify **Today** and **Overdue** due-date badges display correctly on pending tasks and mute when completed.
- Toggle a task between `Pending` and `Completed` (via either the circle button or action button) → stats, progress bar, filter counts, and active filtered list update immediately.
- Edit a task in the modal dialog and click **Save Changes** → updates fields while preserving `id` and `status`, closes modal.
- Cancel editing via **Cancel**, `Escape`, or backdrop click → discards unsaved changes.
- Delete a task → removes item and updates counts/progress; deleting the last task restores the empty state.

**Failure & validation scenarios**
- Submit empty `""` or whitespace-only `"   "` title (Add or Edit) → rejected with `"Title cannot be empty or contain only spaces."`; form does not reset / modal stays open.
- Submit a 1–2 character title (e.g., `"ab"` or `"  a "`) → rejected with `"Title must be at least 3 characters long."`.
- Pass an invalid calendar date (e.g., `"2026-02-31"` or `"2026-13-01"`) to `validateTaskInput` → rejected with a calendar/date error.
- Pass an invalid `priority` or `status` to `validateTaskInput` → rejected with a specific error message.
- Switch to **Pending** or **Completed** when no matching tasks exist → shows the contextual empty-state card.

---

## Known Limitations

- **No persistence**: Tasks are stored in React state only; reloading the browser clears all tasks.
- **No automated test suite**: Only TypeScript, ESLint, and production build checks are automated.
- **Form error scoping**: Both `TaskForm` and `EditTaskModal` store validation messages in a single `error` string displayed beneath the title input, and changing `priority` or `dueDate` does not clear that error until resubmission.
- **Unconditional form reset**: `onAddTask` returns `void`, so `TaskForm` resets its fields even if the parent handler were to reject a task.
- **Stale snapshot checks in handlers**: `handleToggleTask`, `handleEditTask`, and `handleDeleteTask` check `tasks.some(...)` against the render-time closure before calling functional `setTasks((prev) => ...)`, which can drift under rapid same-tick updates.
- **Edit modal state & error visibility**: `editingTask` holds a full `Task` copy instead of an `editingTaskId`, and handler-level errors set during editing render in the page banner behind the `z-50` modal overlay.
- **Modal keyboard focus management**: `EditTaskModal` closes on `Escape` and backdrop click, but does not trap `Tab` focus inside the dialog or restore focus to the triggering **Edit** button on close.
- **`crypto.randomUUID()` context requirement**: Generating task IDs with `crypto.randomUUID()` requires a secure context (`https://` or `localhost`) and can throw on plain HTTP LAN URLs without a fallback.
- **Date parsing edge cases**: `parseLocalDate` in `TaskCard.tsx` uses `new Date(year, month - 1, day)` (which maps years `0–99` to `1900–1999`) and does not reject rollover dates if a task bypasses `validateTaskInput`.
- **Component naming**: `components/TaskList.tsx` currently renders a single `TaskCard` rather than the list container itself (kept for prop compatibility).
