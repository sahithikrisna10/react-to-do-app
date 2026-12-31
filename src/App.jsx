
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  function addTask() {
    if (input.trim() === "") return;

    setTasks([...tasks, {
      id: Date.now(),
      text: input,
      done: false
    }]);

    setInput("");
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  function completeTask(id) {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, done: !task.done }
        : task
    ));
  }

  return (
    <div className="container">
      <h1>My To-Do List 📝</h1>
      <p>Plan your day, achieve your goals!</p>

      <div className="input-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your task..."
        />
        <button onClick={addTask}>Add +</button>
      </div>

      <h3>My Tasks ({tasks.length})</h3>

      {tasks.map(task => (
        <div className="task" key={task.id}>
          <span
            onClick={() => completeTask(task.id)}
            className={task.done ? "done" : ""}
          >
            {task.done ? "✅" : "⬜"} {task.text}
          </span>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
