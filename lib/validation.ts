import type { Task } from "@/types/task";

export const MIN_TITLE_LENGTH = 3;

const VALID_PRIORITIES = new Set<Task["priority"]>(["Low", "Medium", "High"]);
const VALID_STATUSES = new Set<Task["status"]>(["Pending", "Completed"]);

export function validateTaskTitle(title: string): string | null {
  const trimmed = title.trim();

  if (trimmed.length === 0) {
    return "Title cannot be empty or contain only spaces.";
  }

  if (trimmed.length < MIN_TITLE_LENGTH) {
    return `Title must be at least ${MIN_TITLE_LENGTH} characters long.`;
  }

  return null;
}

export function validateTaskInput(input: {
  title: string;
  priority: Task["priority"];
  status?: Task["status"];
  dueDate?: string;
}): string | null {
  const titleError = validateTaskTitle(input.title);
  if (titleError) return titleError;

  if (!VALID_PRIORITIES.has(input.priority)) {
    return "Please select a valid priority (Low, Medium, or High).";
  }

  if (input.status !== undefined && !VALID_STATUSES.has(input.status)) {
    return "Please select a valid status (Pending or Completed).";
  }

  if (input.dueDate) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.dueDate);
    if (!match) {
      return "Please enter a valid due date.";
    }

    const [, yearStr, monthStr, dayStr] = match;
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return "Please enter a valid calendar date.";
    }
  }

  return null;
}
