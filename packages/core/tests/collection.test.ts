import { describe, expect, test } from "vite-plus/test";
import {
  addTask,
  countByStatus,
  filterTasks,
  findTask,
  removeTask,
  sortTasks,
  updateTask,
} from "../src/collection.ts";
import { setStatus } from "../src/task.ts";
import type { Task, TaskStatus } from "../src/types.ts";

function make(id: string, status: TaskStatus, createdAt: number): Task {
  return { id, title: `Task ${id}`, status, createdAt };
}

const tasks: Task[] = [make("a", "todo", 300), make("b", "doing", 200), make("c", "done", 100)];

describe("sortTasks", () => {
  test("puts the newest task first", () => {
    const sorted = sortTasks([make("old", "todo", 1), make("new", "todo", 9)]);
    expect(sorted.map((t) => t.id)).toEqual(["new", "old"]);
  });

  test("does not mutate the input", () => {
    const input = [make("old", "todo", 1), make("new", "todo", 9)];
    sortTasks(input);
    expect(input.map((t) => t.id)).toEqual(["old", "new"]);
  });
});

describe("addTask", () => {
  test("inserts the new task in newest-first order", () => {
    const next = addTask(tasks, make("d", "todo", 250));
    expect(next.map((t) => t.id)).toEqual(["a", "d", "b", "c"]);
  });
});

describe("removeTask", () => {
  test("drops the matching id", () => {
    expect(removeTask(tasks, "b").map((t) => t.id)).toEqual(["a", "c"]);
  });

  test("is a no-op for an unknown id", () => {
    expect(removeTask(tasks, "zzz")).toHaveLength(3);
  });
});

describe("updateTask", () => {
  test("applies the update to one task only", () => {
    const next = updateTask(tasks, "a", (t) => setStatus(t, "done"));
    expect(findTask(next, "a")?.status).toBe("done");
    expect(findTask(next, "b")?.status).toBe("doing");
  });
});

describe("filterTasks", () => {
  test("all returns every task", () => {
    expect(filterTasks(tasks, "all")).toHaveLength(3);
  });

  test("a status returns only that status", () => {
    expect(filterTasks(tasks, "doing").map((t) => t.id)).toEqual(["b"]);
  });
});

describe("countByStatus", () => {
  test("counts each status, including empty ones", () => {
    expect(countByStatus(tasks)).toEqual({ todo: 1, doing: 1, done: 1 });
  });

  test("returns zeroes for an empty list", () => {
    expect(countByStatus([])).toEqual({ todo: 0, doing: 0, done: 0 });
  });
});
