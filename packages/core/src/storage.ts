import { isTaskStatus, type Task } from "./types.ts";

/**
 * Bump the suffix whenever the stored shape changes. Old keys are simply
 * ignored, which is the whole migration story the MVP needs.
 */
export const STORAGE_KEY = "godwit.tasks.v1";

export function serializeTasks(tasks: readonly Task[]): string {
  return JSON.stringify(tasks);
}

/**
 * Never throws. A corrupt or half-written value reads back as an empty list,
 * because losing local tasks is better than a blank screen the user cannot fix.
 */
export function parseTasks(raw: string | null | undefined): Task[] {
  if (!raw) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) return [];
  return parsed.filter(isTask);
}

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.createdAt === "number" &&
    typeof candidate.status === "string" &&
    isTaskStatus(candidate.status)
  );
}
