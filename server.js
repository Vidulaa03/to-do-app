const express = require("express");
const fs = require("fs");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const FILE = "tasks.json";

function readTasks() {
  if (!fs.existsSync(FILE)) {
    return [];
  }
  const data = fs.readFileSync(FILE);
  return JSON.parse(data);
}

function writeTasks(tasks) {
  try {
function writeTasks(tasks) {
  try {
    fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2) + "\n");
  } catch (err) {
    console.error("Error writing tasks to file:", err);
    throw err;
  }
}
// GET all tasks
app.get("/tasks", (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
});

// ADD task
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required." });
  }

  const tasks = readTasks();

  const newTask = {
    id: uuidv4(),
    title,
    description,
    completed: false
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.json(newTask);
});

// TOGGLE task completion
app.put("/tasks/:id/toggle", (req, res) => {
  const tasks = readTasks();
  const taskIndex = tasks.findIndex(task => task.id === req.params.id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks[taskIndex].completed = !tasks[taskIndex].completed;
  writeTasks(tasks);
  res.json({ message: "Task updated" });
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const tasks = readTasks();
  const filteredTasks = tasks.filter(
    task => task.id !== req.params.id
  );

  if (filteredTasks.length === tasks.length) {
    return res.status(404).json({ message: "Task not found" });
  }

  writeTasks(filteredTasks);

  res.json({ message: "Task deleted" });
});
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
})} catch (err) {
    console.error("Error writing tasks to file:", err);
    throw err;
  };
}