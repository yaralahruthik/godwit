import { describe, expect, test } from "vite-plus/test";
import { parseTasks, serializeTasks } from "../src/storage.ts";
import type { Task } from "../src/types.ts";

const tasks: Task[] = [{ id: "a", title: "Write the spec", status: "todo", createdAt: 1 }];

describe("serializeTasks / parseTasks", () => {
  test("round-trips a task list", () => {
    expect(parseTasks(serializeTasks(tasks))).toEqual(tasks);
  });
});

describe("parseTasks", () => {
  test("returns an empty list for missing values", () => {
    expect(parseTasks(null)).toEqual([]);
    expect(parseTasks(undefined)).toEqual([]);
    expect(parseTasks("")).toEqual([]);
  });

  test("returns an empty list for malformed JSON instead of throwing", () => {
    expect(parseTasks("{not json")).toEqual([]);
  });

  test("returns an empty list when the stored value is not an array", () => {
    expect(parseTasks('{"id":"a"}')).toEqual([]);
  });

  test("drops entries that are not tasks", () => {
    const raw = JSON.stringify([
      tasks[0],
      { id: "b" },
      { id: "c", title: "x", status: "nope", createdAt: 2 },
      null,
    ]);
    expect(parseTasks(raw)).toEqual(tasks);
  });
});
