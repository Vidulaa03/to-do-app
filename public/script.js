const API = "/tasks";

async function fetchTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = `task ${task.completed ? "completed" : ""}`;

    div.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.description}</p>

      <div class="actions">
        <button onclick="toggleTask(${task.id})">
          ${task.completed ? "Undo" : "Complete"}
        </button>

        <button onclick="deleteTask(${task.id})">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(div);
  });
}

async function addTask() {
  const title = document.getElementById("title").value;
  const description =
    document.getElementById("description").value;

  if (!title || !description) {
    alert("Please fill all fields");
    return;
  }

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title,
      description
    })
  });

  document.getElementById("title").value = "";
  document.getElementById("description").value = "";

  fetchTasks();
}

async function toggleTask(id) {
  await fetch(`${API}/${id}`, {
    method: "PUT"
  });

  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchTasks();
}

fetchTasks();