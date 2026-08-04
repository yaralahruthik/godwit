import type { Task, TaskStatus } from "@godwit/core";

const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: "To do",
  doing: "Doing",
  done: "Done",
};

interface TaskListProps {
  tasks: readonly Task[];
  onAdvance: (id: string) => void;
  onRemove: (id: string) => void;
}

export function TaskList({ tasks, onAdvance, onRemove }: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="empty">Nothing here yet.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li className={`task is-${task.status}`} key={task.id}>
          <button
            aria-label={`Advance "${task.title}" from ${STATUS_LABELS[task.status]}`}
            className="status"
            onClick={() => onAdvance(task.id)}
            type="button"
          >
            {STATUS_LABELS[task.status]}
          </button>
          <span className="title">{task.title}</span>
          <button
            aria-label={`Delete "${task.title}"`}
            className="remove"
            onClick={() => onRemove(task.id)}
            type="button"
          >
            &times;
          </button>
        </li>
      ))}
    </ul>
  );
}
