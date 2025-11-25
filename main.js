// Select the root app div
const app = document.getElementById("app");

// === Create container ===
const container = document.createElement("div");
container.className = "max-w-xl mx-auto mt-12 p-6 bg-white rounded-2xl shadow";

// === Title ===
const title = document.createElement("h1");
title.textContent = "My To-Do List";
title.className = "text-2xl font-semibold mb-4 text-slate-800";

// === Input row wrapper ===
const inputRow = document.createElement("div");
inputRow.className = "flex items-center mb-4";

// Input field
const input = document.createElement("input");
input.type = "text";
input.placeholder = "Enter a new task...";
input.className =
  "flex-1 border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring focus:ring-slate-200";

// Add button
const addButton = document.createElement("button");
addButton.textContent = "Add Task";
addButton.className =
  "ml-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 active:scale-[.99] transition";

// === List ===
const list = document.createElement("ul");
list.className = "space-y-2";

// === Append elements ===
inputRow.appendChild(input);
inputRow.appendChild(addButton);
container.appendChild(title);
container.appendChild(inputRow);
container.appendChild(list);
app.appendChild(container);

// === Add Task Logic ===
addButton.addEventListener("click", () => {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.className =
    "flex items-center justify-between px-4 py-2 bg-slate-50 rounded-xl border border-slate-200";

  // Text span
  const span = document.createElement("span");
  span.textContent = taskText;
  span.className = "text-slate-700";

  // Remove button (bonus)
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.className =
    "text-sm px-2 py-1 rounded-lg bg-rose-500 text-white hover:bg-rose-600";

  // Append text and button to li
  li.appendChild(span);
  li.appendChild(removeBtn);
  list.appendChild(li);

  // Clear input
  input.value = "";

  // Remove item on button click
  removeBtn.addEventListener("click", () => {
    li.remove();
  });

  // BONUS: toggle completion on text click
  span.addEventListener("click", () => {
    span.classList.toggle("line-through");
    span.classList.toggle("opacity-60");
  });
});
