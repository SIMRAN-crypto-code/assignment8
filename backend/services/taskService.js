const Task = require("../models/Task");

const getAllTasks = async () => {
  return await Task.find();
};

const createTask = async (title) => {
  const task = new Task({ title });
  return await task.save();
};

const updateTaskStatus = async (id, completed) => {
  return await Task.findByIdAndUpdate(
    id,
    { completed },
    { new: true }
  );
};

const searchTasks = async (text) => {
  return await Task.find({
    title: { $regex: text, $options: "i" },
  });
};

module.exports = {
  getAllTasks,
  createTask,
  updateTaskStatus,
  searchTasks,
};