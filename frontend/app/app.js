// const inputBox = document.getElementById("input-box");
// const addBtn = document.getElementById("add-btn");
// const listContainer = document.getElementById("list-container");
// const taskCounter = document.getElementById("task-counter");
// const clearBtn = document.getElementById("clear-btn");

// // Load saved tasks when the page opens
// document.addEventListener("DOMContentLoaded", getTasks);

// // Add task on button click
// addBtn.addEventListener("click", addTask);

// // Add task on pressing 'Enter' key
// inputBox.addEventListener("keypress", function (e) {
//     if (e.key === "Enter") {
//         addTask();
//     }
// });

// function addTask() {
//     if (inputBox.value.trim() === '') {
//         alert("You must write something!");
//         return;
//     }

//     const taskText = inputBox.value.trim();
//     createTaskElement(taskText, false);
    
//     inputBox.value = "";
//     saveData();
//     updateCounter();
// }

// function createTaskElement(text, isChecked) {
//     let li = document.createElement("li");
//     li.innerText = text;
    
//     if (isChecked) {
//         li.classList.add("checked");
//     }

//     let deleteIcon = document.createElement("i");
//     deleteIcon.className = "fa-solid fa-trash delete-icon";
    
//     // Delete functionality
//     deleteIcon.addEventListener("click", function (e) {
//         e.stopPropagation(); // Prevent triggering the 'checked' event
//         li.remove();
//         saveData();
//         updateCounter();
//     });

//     li.appendChild(deleteIcon);

//     // Toggle checked state on click
//     li.addEventListener("click", function () {
//         li.classList.toggle("checked");
//         saveData();
//         updateCounter();
//     });

//     listContainer.appendChild(li);
//     updateCounter();
// }

// // Update the pending task counter
// function updateCounter() {
//     const totalTasks = listContainer.children.length;
//     const completedTasks = document.querySelectorAll("ul li.checked").length;
//     const pendingTasks = totalTasks - completedTasks;
    
//     taskCounter.innerText = `You have ${pendingTasks} pending tasks`;
// }

// // Clear all tasks
// clearBtn.addEventListener("click", function () {
//     if (confirm("Are you sure you want to clear all tasks?")) {
//         listContainer.innerHTML = "";
//         localStorage.removeItem("tasks");
//         updateCounter();
//     }
// });

// // Save tasks to LocalStorage
// function saveData() {
//     let tasks = [];
//     document.querySelectorAll("ul li").forEach(li => {
//         tasks.push({
//             text: li.firstChild.textContent.trim(),
//             completed: li.classList.contains("checked")
//         });
//     });
//     localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// // Retrieve tasks from LocalStorage
// function getTasks() {
//     let tasks = localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
//     tasks.forEach(task => {
//         createTaskElement(task.text, task.completed);
//     });
//     updateCounter();
// }