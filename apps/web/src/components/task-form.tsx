import { useState } from "react";

interface TaskFormProps {
  onAdd: (title: string) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (title.trim().length === 0) return;
    onAdd(title);
    setTitle("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="new-task">
        New task
      </label>
      <input
        autoComplete="off"
        id="new-task"
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs doing?"
        value={title}
      />
      <button disabled={title.trim().length === 0} type="submit">
        Add
      </button>
    </form>
  );
}
