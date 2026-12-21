"use client";

import type { TaskFilter as TaskFilterValue } from "@/types/task";

interface TaskFilterCounts {
  all: number;
  pending: number;
  completed: number;
}

interface TaskFilterProps {
  value: TaskFilterValue;
  onChange: (filter: TaskFilterValue) => void;
  counts?: TaskFilterCounts;
}

const FILTER_OPTIONS: { value: TaskFilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

export default function TaskFilter({
  value,
  onChange,
  counts,
}: TaskFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter tasks by status"
      className="inline-flex w-full flex-wrap items-center gap-1 rounded-xl bg-zinc-200/70 p-1 sm:w-auto dark:bg-zinc-900 dark:ring-1 dark:ring-zinc-800"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = value === option.value;
        const count = counts?.[option.value];

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 sm:flex-none ${
              isActive
                ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            <span>{option.label}</span>
            {count !== undefined && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs leading-none tabular-nums ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
                    : "bg-zinc-300/60 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
