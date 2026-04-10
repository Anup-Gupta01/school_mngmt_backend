const Task = require("../models/Task");

const getAllTasks = async (req, res) => {
  try {
    // Populate student name and grade so the frontend doesn't need a second request
    const tasks = await Task.find()
      .populate("student", "name grade section")
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
};

const addTask = async (req, res) => {
  const { title, description, dueDate, student } = req.body;

  if (!title || !student) {
    return res.status(400).json({ message: "Title and student are required" });
  }

  try {
    const task = await Task.create({ title, description, dueDate, student });
    // Return the populated task so the frontend can show the student name immediately
    const populated = await task.populate("student", "name grade section");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: "Failed to create task" });
  }
};

const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("student", "name grade section");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Failed to update task" });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete task" });
  }
};

module.exports = { getAllTasks, addTask, updateTask, deleteTask };
