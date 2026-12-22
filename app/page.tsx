'use client';

import { useState } from "react";
import EditTaskModal from "@/components/EditTaskModal";
import TaskFilter from "@/components/TaskFilter";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import TaskStats, { toggleTaskStatus } from "@/components/TaskStats";
import { validateTaskInput } from "@/lib/validation";
import type { Task, TaskFilter as TaskFilterValue } from "@/types/task";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilterValue>("all");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [actionError, setActionError] = useState("");

  function handleAddTask(newTask: Omit<Task, "id">) {
    const validationError = validateTaskInput(newTask);
    if (validationError) {
      setActionError(validationError);
      return false;
    }

    setActionError("");
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        ...newTask,
        title: newTask.title.trim(),
        description: newTask.description.trim(),
      },
      ...prev,
    ]);
  }

  function handleToggleTask(id: string) {
    if (!id.trim() || !tasks.some((task) => task.id === id)) {
      setActionError("Could not update task status: task was not found.");
      return;
    }

    setActionError("");
    setTasks((prev) => toggleTaskStatus(prev, id));
  }

  function handleEditTask(id: string, updates: Omit<Task, "id" | "status">) {
    if (!id.trim() || !tasks.some((task) => task.id === id)) {
      setActionError("Could not edit task: task was not found.");
      return;
    }

    const validationError = validateTaskInput(updates);
    if (validationError) {
      setActionError(validationError);
      return;
    }

    setActionError("");
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
            ...task,
            ...updates,
            title: updates.title.trim(),
            description: updates.description.trim(),
          }
          : task
      )
    );
    setEditingTask(null);
  }

  function handleDeleteTask(id: string) {
    if (!id.trim() || !tasks.some((task) => task.id === id)) {
      setActionError("Could not delete task: task was not found.");
      return;
    }

    setActionError("");
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingTask?.id === id) {
      setEditingTask(null);
    }
  }

  const pendingCount = tasks.filter((task) => task.status === "Pending").length;
  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return task.status === "Pending";
    if (filter === "completed") return task.status === "Completed";
    return true;
  });

  const emptyState =
    tasks.length === 0
      ? {
        title: "No tasks yet",
        description:
          "Create your first task using the form to start tracking your work.",
      }
      : filter === "pending"
        ? {
          title: "All caught up!",
          description:
            "You have no pending tasks right now. Great job staying on top of things.",
        }
        : {
          title: "No completed tasks yet",
          description:
            "Mark a task as complete to see your progress appear here.",
        };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-zinc-50 to-slate-100/80 px-4 py-8 font-sans sm:px-6 sm:py-12 dark:from-zinc-950 dark:via-zinc-950 dark:to-slate-950">
      <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 dark:bg-indigo-500">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
                Smart Task Manager
              </h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Organize priorities, track deadlines, and stay productive.
              </p>
            </div>
          </div>
        </header>

        <TaskStats tasks={tasks} />

        {actionError && (
          <div
            role="alert"
            className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 shadow-sm dark:border-rose-900/80 dark:bg-rose-950/60 dark:text-rose-300"
          >
            <div className="flex items-center gap-2.5">
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{actionError}</span>
            </div>
            <button
              type="button"
              onClick={() => setActionError("")}
              aria-label="Dismiss error"
              className="rounded-lg p-1 text-rose-600 transition-colors hover:bg-rose-100 dark:text-rose-300 dark:hover:bg-rose-900/60"
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
              </svg>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start lg:gap-8">
          <div className="lg:sticky lg:top-8">
            <TaskForm onAddTask={handleAddTask} />
          </div>

          <section aria-label="Task list" className="min-w-0 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <TaskFilter
                value={filter}
                onChange={setFilter}
                counts={{
                  all: tasks.length,
                  pending: pendingCount,
                  completed: completedCount,
                }}
              />
              <p className="text-xs font-medium text-zinc-500 tabular-nums dark:text-zinc-400">
                Showing {filteredTasks.length} of {tasks.length}{" "}
                {tasks.length === 1 ? "task" : "tasks"}
              </p>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white/60 px-6 py-12 text-center dark:border-zinc-700 dark:bg-zinc-900/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-500">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="3" />
                    <path d="M9 12h6M12 9v6" />
                  </svg>
                </div>
                <h2 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {emptyState.title}
                </h2>
                <p className="mt-1 max-w-xs text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {emptyState.description}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTasks.map((task) => (
                  <TaskList
                    key={task.id}
                    task={task}
                    onToggle={handleToggleTask}
                    onEdit={setEditingTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {editingTask && (
        <EditTaskModal
          key={editingTask.id}
          task={editingTask}
          onSave={handleEditTask}
          onClose={() => setEditingTask(null)}
        />
      )}
    </main>
  );
}
