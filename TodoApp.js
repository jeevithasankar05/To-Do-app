import React, { useState, useEffect } from "react";
import axios from "axios";
import confetti from "canvas-confetti";

function TodoApp({ onLogout }) {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tasks, setTasks] = useState([]);

  // Helper to get task ID safely
  const getTaskId = (t) => t._id || t.id;

  // Fetch tasks
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/tasks")
      .then((res) => {
        const safeTasks = res.data.map((t) => ({
          ...t,
          completed: t.completed || false,
        }));
        setTasks(safeTasks);
      })
      .catch((err) => console.error("Error fetching tasks:", err));
  }, []);

  // Add Task
  const addTask = () => {
    if (!task.trim()) {
      alert("Task cannot be empty ❌");
      return;
    }

    axios
      .post("http://localhost:5000/api/tasks", { text: task.trim(), date, time })
      .then((res) => {
        const newTask = { ...res.data, completed: res.data.completed || false };
        setTasks([newTask, ...tasks]);
        setTask("");
        setDate("");
        setTime("");
      })
      .catch((err) => console.error("Error adding task:", err));
  };

  // Delete Task
  const deleteTask = (id) => {
    axios
      .delete(`http://localhost:5000/api/tasks/${id}`)
      .then(() => setTasks(tasks.filter((t) => getTaskId(t) !== id)))
      .catch((err) => console.error("Error deleting task:", err));
  };

  // ✅ Toggle Complete instantly + Confetti + Backend update
  const toggleComplete = (id) => {
    // 1️⃣ Optimistic UI update
    setTasks(tasks.map((t) =>
      getTaskId(t) === id ? { ...t, completed: !t.completed } : t
    ));

    // 2️⃣ Trigger confetti if marking complete
    const taskToToggle = tasks.find((t) => getTaskId(t) === id);
    if (taskToToggle && !taskToToggle.completed) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
    }

    // 3️⃣ Update backend asynchronously
    const newStatus = taskToToggle ? !taskToToggle.completed : true;
    axios
      .patch(`http://localhost:5000/api/tasks/${id}`, { completed: newStatus })
      .then((res) => {
        // Sync backend response
        setTasks((tasks) =>
          tasks.map((t) => (getTaskId(t) === id ? { ...res.data, completed: res.data.completed ?? newStatus } : t))
        );
      })
      .catch((err) => console.error("Error updating task:", err));
  };

  return (
    <div>
      <header className="banner green">
        <h1>📆 My Daily To-Do Planner</h1>
        <button onClick={onLogout} className="nav-btn">
          🔙 Logout
        </button>
      </header>

      <section className="todo-container">
        <h2>Task List with Reminders</h2>

        <div className="task-inputs">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          <button className="add-btn" onClick={addTask}>
            ➕ Add Task
          </button>
        </div>

        <ul className="task-list">
          {tasks.length === 0 ? (
            <p>No tasks yet. Start adding some ✅</p>
          ) : (
            tasks.map((t) => {
              const id = getTaskId(t);
              return (
                <li key={id} className="task-item">
                  <span
                    style={{
                      textDecoration: t.completed ? "line-through" : "none",
                      color: t.completed ? "gray" : "black",
                    }}
                  >
                    {t.text || "Untitled Task"} {t.date && `📅 ${t.date}`}{" "}
                    {t.time && `⏰ ${t.time}`}
                  </span>
                  <button className="finish-btn" onClick={() => toggleComplete(id)}>
                    {t.completed ? "✅ Finished" : "✔️ Finish"}
                  </button>
                  <button className="delete-btn" onClick={() => deleteTask(id)}>
                    ❌ Delete
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </section>
    </div>
  );
}

export default TodoApp;
