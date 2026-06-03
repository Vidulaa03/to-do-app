const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const FILE = "tasks.json";

// Read tasks
function readTasks() {
  const data = fs.readFileSync(FILE);
  return JSON.parse(data);
}

// Write tasks
function writeTasks(tasks) {
  fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

// GET all tasks
app.get("/tasks", (req, res) => {
  const tasks = readTasks();
  res.json(tasks);
});

// ADD task
app.post("/tasks", (req, res) => {
  const tasks = readTasks();

  const newTask = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    completed: false
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.json(newTask);
});

// TOGGLE complete
app.put("/tasks/:id", (req, res) => {
  const tasks = readTasks();

  const updatedTasks = tasks.map(task => {
    if (task.id == req.params.id) {
      task.completed = !task.completed;
    }
    return task;
  });

  writeTasks(updatedTasks);
  res.json({ message: "Task updated" });
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const tasks = readTasks();

  const filteredTasks = tasks.filter(
    task => task.id != req.params.id
  );

  writeTasks(filteredTasks);

  res.json({ message: "Task deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});