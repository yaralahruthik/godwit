import { TASK_STATUSES, type Task, type TaskStatus } from "./types.ts";

/** Thrown when a task is created or renamed with a title that has no visible characters. */
export class InvalidTaskTitleError extends Error {
  constructor() {
    super("A task title must contain at least one visible character.");
    this.name = "InvalidTaskTitleError";
  }
}

export interface CreateTaskInput {
  id: string;
  title: string;
  createdAt: number;
  status?: TaskStatus;
}

export function createTask(input: CreateTaskInput): Task {
  assertUsableTitle(input.title);
  return {
    id: input.id,
    title: input.title.trim(),
    status: input.status ?? "todo",
    createdAt: input.createdAt,
  };
}

export function renameTask(task: Task, title: string): Task {
  assertUsableTitle(title);
  return { ...task, title: title.trim() };
}

export function setStatus(task: Task, status: TaskStatus): Task {
  return task.status === status ? task : { ...task, status };
}

/** Cycles todo -> doing -> done -> todo. This is what clicking a task does. */
export function advanceStatus(status: TaskStatus): TaskStatus {
  const index = TASK_STATUSES.indexOf(status);
  return TASK_STATUSES[(index + 1) % TASK_STATUSES.length];
}

export function advanceTask(task: Task): Task {
  return setStatus(task, advanceStatus(task.status));
}

export function isDone(task: Task): boolean {
  return task.status === "done";
}

function assertUsableTitle(title: string): void {
  if (title.trim().length === 0) {
    throw new InvalidTaskTitleError();
  }
}
