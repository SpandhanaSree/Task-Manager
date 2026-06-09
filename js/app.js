import { addTask } from "./task.js";
import { renderTasks } from "./ui.js";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");

renderTasks();

addBtn.addEventListener("click", () => {

    const taskText = taskInput.value.trim();
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    if(taskText === ""){
        alert("Enter a task");
        return;
    }

    addTask(taskText, priority, dueDate);

    taskInput.value = "";

    renderTasks(searchInput.value);
});

searchInput.addEventListener("input", () => {
    renderTasks(searchInput.value);
});

if (localStorage.getItem("theme") === "true") {
    document.body.classList.add("dark");
}


const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        localStorage.setItem(
            "theme",
            document.body.classList.contains("dark")
        );
    });
}