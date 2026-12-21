"use client";

import TaskCard from "@/components/TaskCard";
import type { Task } from "@/types/task";

interface TaskListProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({
  task,
  onToggle,
  onEdit,
  onDelete,
}: TaskListProps) {
  return (
    <TaskCard
      task={task}
      onToggle={onToggle}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
