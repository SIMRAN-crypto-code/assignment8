import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/tasks";

const Todo = () => {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // GET TASKS
  const fetchTasks = async () => {

    const res = await axios.get(API);

    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);


  // ADD TASK
  const addTask = async () => {

    if(!title) return;

    await axios.post(API, {
      title
    });

    setTitle("");

    fetchTasks();
  };


  // DELETE TASK
  const deleteTask = async (id) => {

    await axios.delete(`${API}/${id}`);

    fetchTasks();
  };


  // TOGGLE STATUS
  const toggleTask = async (task) => {

    await axios.put(`${API}/${task._id}`, {
      completed: !task.completed
    });

    fetchTasks();
  };


  return (
    <div className="container">

      <h1>To Do App</h1>

      <div>

        <input
          type="text"
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={addTask}>
          Add
        </button>

      </div>

      {
        tasks.map((task) => (

          <div key={task._id}>

            <span
              onClick={() => toggleTask(task)}
              style={{
                textDecoration: task.completed
                  ? "line-through"
                  : "none",
                cursor: "pointer"
              }}
            >
              {task.title}
            </span>

            <button onClick={() => deleteTask(task._id)}>
              Delete
            </button>

          </div>
        ))
      }

    </div>
  );
};

export default Todo;