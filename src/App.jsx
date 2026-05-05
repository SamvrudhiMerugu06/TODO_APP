import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { text: input, done: false }]);
    setInput("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      <div className="card">
        <h1>✨ Creative Todo</h1>
        <p className="subtitle">
          {tasks.length} task{tasks.length !== 1 && "s"}
        </p>

        <div className="input-box">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What’s your next plan?"
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <div className="list">
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet 🚀</p>
          ) : (
            tasks.map((task, index) => (
              <div key={index} className="task">
                <span
                  className={task.done ? "done" : ""}
                  onClick={() => toggleTask(index)}
                >
                  {task.text}
                </span>

                <button onClick={() => deleteTask(index)}>✖</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}