import type { Task } from "@/types/task";

interface TaskStatsProps {
  tasks: Task[];
}

export function toggleTaskStatus(tasks: Task[], id: string): Task[] {
  return tasks.map((task) =>
    task.id === id
      ? {
          ...task,
          status: task.status === "Pending" ? "Completed" : "Pending",
        }
      : task
  );
}

export default function TaskStats({ tasks }: TaskStatsProps) {
  const totalCount = tasks.length;
  const pendingCount = tasks.filter((task) => task.status === "Pending").length;
  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const completionRate =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <section aria-label="Task summary" className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
              Total Tasks
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
              {totalCount}
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path d="M8 9h8M8 13h8M8 17h5" />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <p className="text-xs font-medium tracking-wide text-amber-700 uppercase dark:text-amber-400">
              Pending
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-amber-600 dark:text-amber-300">
              {pendingCount}
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <p className="text-xs font-medium tracking-wide text-indigo-700 uppercase dark:text-indigo-400">
              Completed
            </p>
            <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums text-indigo-600 dark:text-indigo-300">
              {completedCount}
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="m8.5 12.5 2.5 2.5 4.5-5" />
            </svg>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200/90 bg-white px-4 py-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-zinc-600 dark:text-zinc-400">
            Overall progress
          </span>
          <span className="tabular-nums text-zinc-900 dark:text-zinc-100">
            {completionRate}%{" "}
            <span className="font-normal text-zinc-400 dark:text-zinc-500">
              ({completedCount}/{totalCount})
            </span>
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-300 ease-out"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </section>
  );
}
