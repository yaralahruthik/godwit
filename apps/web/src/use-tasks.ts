import {
  addTask as addToList,
  advanceTask,
  createTask,
  parseTasks,
  removeTask as removeFromList,
  serializeTasks,
  sortTasks,
  STORAGE_KEY,
  updateTask,
  type Task,
} from "@godwit/core";
import { useState } from "react";

function load(): Task[] {
  return sortTasks(parseTasks(localStorage.getItem(STORAGE_KEY)));
}

function save(tasks: readonly Task[]): void {
  localStorage.setItem(STORAGE_KEY, serializeTasks(tasks));
}

export interface UseTasks {
  tasks: Task[];
  add: (title: string) => void;
  advance: (id: string) => void;
  remove: (id: string) => void;
}

/**
 * Owns the task list and its one side effect: writing to localStorage.
 * Every mutation goes through `commit`, so there is no effect to keep in sync.
 */
export function useTasks(): UseTasks {
  const [tasks, setTasks] = useState<Task[]>(load);

  function commit(next: Task[]): void {
    save(next);
    setTasks(next);
  }

  return {
    tasks,
    add(title) {
      const task = createTask({
        id: crypto.randomUUID(),
        title,
        createdAt: Date.now(),
      });
      commit(addToList(tasks, task));
    },
    advance(id) {
      commit(updateTask(tasks, id, advanceTask));
    },
    remove(id) {
      commit(removeFromList(tasks, id));
    },
  };
}
