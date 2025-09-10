const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const toggleListBtn = document.getElementById("toggleListBtn");

// Add Task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;

  span.addEventListener("click", () => {
    span.classList.toggle("completed");
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("deleteBtn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // Show toggle button
  toggleListBtn.classList.remove("hidden");

  // Clear input
  taskInput.value = "";
}

// Toggle list visibility
toggleListBtn.addEventListener("click", () => {
  taskList.classList.toggle("hidden");
  toggleListBtn.textContent = taskList.classList.contains("hidden") 
    ? "Show Previous Tasks" 
    : "Hide Previous Tasks";
});

// Add task on button click
addBtn.addEventListener("click", addTask);

// Add task on Enter key
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});
