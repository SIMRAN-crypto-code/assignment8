const taskService = require("../services/taskService");

const getTasks = async (req, res) => {
  try {
    const tasks = await taskService.getAllTasks();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Could not fetch tasks",
    });
  }
};

const addTask = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || title.trim().length < 3) {
      return res.status(400).json({
        message: "Task title must be at least 3 characters",
      });
    }

    const newTask = await taskService.createTask(title);

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({
      message: "Unable to create task",
    });
  }
};

const changeStatus = async (req, res) => {
  try {
    const updatedTask = await taskService.updateTaskStatus(
      req.params.id,
      req.body.completed
    );

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({
      message: "Status update failed",
    });
  }
};

const searchTask = async (req, res) => {
  try {
    const query = req.query.q;

    const tasks = await taskService.searchTasks(query);

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Search failed",
    });
  }
};

module.exports = {
  getTasks,
  addTask,
  changeStatus,
  searchTask,
};