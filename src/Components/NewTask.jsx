import { useState } from "react";

export default function NewTask({ onAdd }) {
  const [newTask, setNewTask] = useState("");

  function handleChange(event) {
    setNewTask(event.target.value);
  }

  function handleClick() {
    onAdd(newTask);
    setNewTask("");
  }

  return (
    <div className="flex items-center gap-4">
      <input
        type="text"
        className="w-64 px-2 py-1 rounded-sm bg-stone-200"
        onChange={handleChange}
        value={newTask}
      />
      <button
        className="p-2 text-stone-600 bg-stone-300 hover:text-stone-950 hover:bg-stone-400 rounded-md"
        onClick={handleClick}
      >
        + Add Task
      </button>
    </div>
  );
}
