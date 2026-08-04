import { filterTasks, type StatusFilter } from "@godwit/core";
import { useState } from "react";
import { FilterTabs } from "./components/filter-tabs.tsx";
import { TaskForm } from "./components/task-form.tsx";
import { TaskList } from "./components/task-list.tsx";
import { useTasks } from "./use-tasks.ts";

export function App() {
  const { tasks, add, advance, remove } = useTasks();
  const [filter, setFilter] = useState<StatusFilter>("all");
  const visible = filterTasks(tasks, filter);

  return (
    <main className="app">
      <header className="app-header">
        <h1>Godwit</h1>
        <p className="count">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </p>
      </header>

      <TaskForm onAdd={add} />
      <FilterTabs onChange={setFilter} value={filter} />
      <TaskList onAdvance={advance} onRemove={remove} tasks={visible} />
    </main>
  );
}
