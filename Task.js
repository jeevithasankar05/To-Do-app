const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  text: { type: String, required: true },
  date: String,
  time: String
}, {
  timestamps: true
});

module.exports = mongoose.model("Task", taskSchema);
