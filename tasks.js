const express = require("express");
const router = express.Router();
const Task = require("./Task");

// Get all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }); // Show newest first
    res.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ message: "Server error while fetching tasks" });
  }
});

// Add task
router.post("/", async (req, res) => {
  try {
    const { text, date, time } = req.body;
    if (!text) {
      return res.status(400).json({ message: "Task text is required" });
    }
    const newTask = new Task({ text, date, time });
    await newTask.save();
    res.status(201).json(newTask); // 201 Created is more appropriate
  } catch (error) {
    console.error("Error adding task:", error);
    res.status(500).json({ message: "Server error while adding task" });
  }
});

// Delete task
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ message: "Server error while deleting task" });
  }
});

module.exports = router;
