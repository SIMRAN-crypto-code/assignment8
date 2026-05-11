import { useEffect, useState } from "react";
import "./Todo.css";

function Todo() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API = import.meta.env.VITE_API_URL;

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await fetch(API);
      const data = await response.json();

      setTasks(data);
      setError("");
    } catch (err) {
      setError("Could not load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (text.trim().length < 3) {
      setError("Enter at least 3 characters");
      return;
    }

    try {
      setLoading(true);

      await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: text,
        }),
      });

      setText("");
      fetchTasks();
    } catch (err) {
      setError("Task not added");
    } finally {
      setLoading(false);
    }
  };

  const toggleStatus = async (id, completed) => {
    try {
      await fetch(`${API}/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          completed: !completed,
        }),
      });

      fetchTasks();
    } catch (err) {
      setError("Could not update task");
    }
  };

  const searchTask = async () => {
    try {
      const response = await fetch(`${API}/search?q=${search}`);

      const data = await response.json();

      setTasks(data);
    } catch (err) {
      setError("Search failed");
    }
  };

  return (
    <div className="todo-container">
      <h1>Todo App</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search task"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button onClick={searchTask}>Search</button>
      </div>

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
          <p
            className={task.completed ? "done" : ""}
          >
            {task.title}
          </p>

          <button
            onClick={() =>
              toggleStatus(task._id, task.completed)
            }
          >
            {task.completed ? "Undo" : "Complete"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default Todo;