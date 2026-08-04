/**
 * The three states a Godwit task moves through. Deliberately fixed for the MVP:
 * custom columns are out of scope.
 */
export const TASK_STATUSES = ["todo", "doing", "done"] as const;

export type TaskStatus = (typeof TASK_STATUSES)[number];

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  /** Epoch milliseconds. Injected by the caller so the domain stays pure. */
  createdAt: number;
}

/** What the task list is currently showing. */
export type StatusFilter = TaskStatus | "all";

export const STATUS_FILTERS = ["all", ...TASK_STATUSES] as const;

export function isTaskStatus(value: string): value is TaskStatus {
  return (TASK_STATUSES as readonly string[]).includes(value);
}

export function isStatusFilter(value: string): value is StatusFilter {
  return (STATUS_FILTERS as readonly string[]).includes(value);
}
