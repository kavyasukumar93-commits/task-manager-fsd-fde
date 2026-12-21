"use client";

import { useState, type FormEvent } from "react";
import { MIN_TITLE_LENGTH, validateTaskInput } from "@/lib/validation";
import type { Task } from "@/types/task";

type Priority = Task["priority"];

interface TaskFormProps {
  onAddTask: (task: Omit<Task, "id">) => void;
}

const DEFAULT_PRIORITY: Priority = "Medium";

const PRIORITY_DOT: Record<Priority, string> = {
  Low: "bg-emerald-500",
  Medium: "bg-amber-500",
  High: "bg-rose-500",
};

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>(DEFAULT_PRIORITY);
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  function resetForm() {
    setTitle("");
    setDescription("");
    setPriority(DEFAULT_PRIORITY);
    setDueDate("");
    setError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateTaskInput({
      title,
      priority,
      status: "Pending",
      dueDate,
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      status: "Pending",
      dueDate,
    });

    resetForm();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900"
      noValidate
    >
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
          </svg>
        </span>
        <div>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Add New Task
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            New tasks start as Pending.
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="task-title"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Title <span className="text-rose-500">*</span>
          </label>
          <input
            id="task-title"
            name="title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError("");
            }}
            placeholder="e.g. Finish project proposal"
            minLength={MIN_TITLE_LENGTH}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "task-title-error" : undefined}
            className={`mt-1.5 w-full rounded-xl border bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-950 ${error
                ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20 dark:border-rose-500/70"
                : "border-zinc-200 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-zinc-700"
              }`}
          />
          {error && (
            <p
              id="task-title-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
            >
              {error}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Description{" "}
            <span className="font-normal text-zinc-400">(optional)</span>
          </label>
          <textarea
            id="task-description"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add context, links, or next steps"
            rows={3}
            className="mt-1.5 w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:bg-zinc-950"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div>
            <label
              htmlFor="task-priority"
              className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              <span>Priority</span>
              <span
                className={`h-2 w-2 rounded-full ${PRIORITY_DOT[priority]}`}
                aria-hidden="true"
              />
            </label>
            <select
              id="task-priority"
              name="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-900 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:focus:bg-zinc-950"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="task-due-date"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Due Date{" "}
              <span className="font-normal text-zinc-400">(optional)</span>
            </label>
            <input
              id="task-due-date"
              name="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-900 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:focus:bg-zinc-950"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:bg-indigo-500 dark:hover:bg-indigo-400"
        >
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
          </svg>
          Add Task
        </button>
      </div>
    </form>
  );
}
