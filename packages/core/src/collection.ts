import { TASK_STATUSES, type StatusFilter, type Task, type TaskStatus } from "./types.ts";

/** Newest task first. Every list read in the app goes through this ordering. */
export function sortTasks(tasks: readonly Task[]): Task[] {
  return [...tasks].sort((a, b) => b.createdAt - a.createdAt);
}

export function addTask(tasks: readonly Task[], task: Task): Task[] {
  return sortTasks([...tasks, task]);
}

export function removeTask(tasks: readonly Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function updateTask(
  tasks: readonly Task[],
  id: string,
  update: (task: Task) => Task,
): Task[] {
  return tasks.map((task) => (task.id === id ? update(task) : task));
}

export function findTask(tasks: readonly Task[], id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

export function filterTasks(tasks: readonly Task[], filter: StatusFilter): Task[] {
  return filter === "all" ? [...tasks] : tasks.filter((task) => task.status === filter);
}

export function countByStatus(tasks: readonly Task[]): Record<TaskStatus, number> {
  const counts = Object.fromEntries(TASK_STATUSES.map((status) => [status, 0])) as Record<
    TaskStatus,
    number
  >;

  for (const task of tasks) {
    counts[task.status] += 1;
  }

  return counts;
}
