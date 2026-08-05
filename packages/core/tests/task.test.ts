import { describe, expect, test } from "vite-plus/test";
import {
  advanceStatus,
  advanceTask,
  createTask,
  InvalidTaskTitleError,
  isDone,
  renameTask,
  setStatus,
} from "../src/task.ts";

function task(overrides: Partial<Parameters<typeof createTask>[0]> = {}) {
  return createTask({ id: "t1", title: "Write the spec", createdAt: 1000, ...overrides });
}

describe("createTask", () => {
  test("starts a new task in todo", () => {
    expect(task().status).toBe("todo");
  });

  test("keeps the id and createdAt it was handed", () => {
    const created = task({ id: "abc", createdAt: 42 });
    expect(created.id).toBe("abc");
    expect(created.createdAt).toBe(42);
  });

  test("accepts an explicit starting status", () => {
    expect(task({ status: "doing" }).status).toBe("doing");
  });

  test("rejects a title with no visible characters", () => {
    expect(() => task({ title: "" })).toThrow(InvalidTaskTitleError);
    expect(() => task({ title: "   " })).toThrow(InvalidTaskTitleError);
  });

  test("trims leading and trailing whitespace from the title", () => {
    expect(task({ title: "  Buy milk  " }).title).toBe("Buy milk");
  });
});

describe("renameTask", () => {
  test("replaces the title and leaves everything else alone", () => {
    const renamed = renameTask(task(), "Ship the spec");
    expect(renamed.title).toBe("Ship the spec");
    expect(renamed.id).toBe("t1");
    expect(renamed.status).toBe("todo");
  });

  test("rejects an empty title", () => {
    expect(() => renameTask(task(), "  ")).toThrow(InvalidTaskTitleError);
  });

  test("trims leading and trailing whitespace from the title", () => {
    expect(renameTask(task(), "  Buy milk  ").title).toBe("Buy milk");
  });
});

describe("advanceStatus", () => {
  test("cycles todo -> doing -> done -> todo", () => {
    expect(advanceStatus("todo")).toBe("doing");
    expect(advanceStatus("doing")).toBe("done");
    expect(advanceStatus("done")).toBe("todo");
  });

  test("advanceTask returns a new task at the next status", () => {
    const original = task();
    const advanced = advanceTask(original);
    expect(advanced.status).toBe("doing");
    expect(original.status).toBe("todo");
  });
});

describe("setStatus", () => {
  test("returns the same reference when the status is unchanged", () => {
    const original = task();
    expect(setStatus(original, "todo")).toBe(original);
  });

  test("returns a new task when the status changes", () => {
    const original = task();
    expect(setStatus(original, "done")).not.toBe(original);
    expect(isDone(setStatus(original, "done"))).toBe(true);
  });
});
