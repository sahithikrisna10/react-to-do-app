
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("myTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");

  // Save tasks in Local Storage
  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add or Update Task
  const addTask = () => {
    if (!input.trim()) return;

    if (editId !== null) {
      setTasks(tasks.map((task) =>
        task.id === editId
          ? { ...task, text: input }
          : task
      ));
      setEditId(null);
    } else {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          text: input,
          completed: false
        }
      ]);
    }

    setInput("");
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Complete Task
  const toggleTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  // Edit Task
  const editTask = (task) => {
    setInput(task.text);
    setEditId(task.id);
  };

  // Clear Completed Tasks
  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="app">
      <div className="todo-container">

        <h1>My Todo App 📝</h1>

        <div className="input-box">
          <input
            type="text"
            placeholder="Enter your task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />

          <button onClick={addTask}>
            {editId !== null ? "Update" : "Add"}
          </button>
        </div>

        <div className="stats">
          <p>Total: {tasks.length}</p>
          <p>Completed: {completedCount}</p>
          <p>Pending: {tasks.length - completedCount}</p>
        </div>

        <div className="filters">
          <button onClick={() => setFilter("all")}>
            All
          </button>

          <button onClick={() => setFilter("pending")}>
            Pending
          </button>

          <button onClick={() => setFilter("completed")}>
            Completed
          </button>
        </div>

        <ul>
          {filteredTasks.map((task) => (
            <li key={task.id}>

              <span
                onClick={() => toggleTask(task.id)}
                className={task.completed ? "completed" : ""}
              >
                {task.text}
              </span>

              <div className="actions">
                <button
                  className="edit-btn"
                  onClick={() => editTask(task)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>

            </li>
          ))}
        </ul>

        {filteredTasks.length === 0 && (
          <p className="empty">No tasks found!</p>
        )}

        <button
          className="clear-btn"
          onClick={clearCompleted}
        >
          Clear Completed
        </button>

      </div>
    </div>
  );
}

export default App;
