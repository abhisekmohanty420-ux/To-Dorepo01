const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const progressBar = document.querySelector(".progress-bar");
const count = document.getElementById("count");

let totalTasks = 0;
let completedTasks = 0;

// Add Task
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="task-left">
            <input type="checkbox" class="check">
            <span>${text}</span>
        </div>

        <div class="icons">
            <i class="fa-solid fa-pen edit"></i>
            <i class="fa-solid fa-trash delete"></i>
        </div>
    `;

    taskList.appendChild(li);

    totalTasks++;

    updateProgress();

    taskInput.value = "";

    // Checkbox
    const checkbox = li.querySelector(".check");
    const taskText = li.querySelector("span");

    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {
            completedTasks++;
            taskText.classList.add("completed");
        } else {
            completedTasks--;
            taskText.classList.remove("completed");
        }

        updateProgress();

    });

    // Delete
    const deleteBtn = li.querySelector(".delete");

    deleteBtn.addEventListener("click", function () {

        if (checkbox.checked) {
            completedTasks--;
        }

        totalTasks--;

        li.remove();

        updateProgress();

    });

    // Edit
    const editBtn = li.querySelector(".edit");

    editBtn.addEventListener("click", function () {

        const newTask = prompt("Edit Task", taskText.innerText);

        if (newTask !== null && newTask.trim() !== "") {
            taskText.innerText = newTask;
        }

    });

}

// Update Progress
function updateProgress() {

    count.innerText = `${completedTasks}/${totalTasks}`;

    if (totalTasks === 0) {
        progressBar.style.width = "0%";
        return;
    }

    let percent = (completedTasks / totalTasks) * 100;

    progressBar.style.width = percent + "%";

}