import { getTasks } from "./storage.js";
import { deleteTask, editTask, toggleTask } from "./task.js";

export function renderTasks(searchText = "") {


    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    const tasks = getTasks();

    const filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(searchText.toLowerCase())
    );

    filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.classList.add(task.priority.toLowerCase());


        li.innerHTML = `
            <div>
                <input type="checkbox" class="complete"
                ${task.completed ? "checked" : ""}>
                <span class="${task.completed ? "completed" : ""}">
                    ${task.text}
                </span>
            </div>

            <div>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        li.querySelector(".complete").addEventListener("change", () => {
    toggleTask(task.id);
    renderTasks(searchText);
        });


        li.querySelector(".delete").addEventListener("click", () => {
            deleteTask(task.id);
            renderTasks(searchText);
        });

        li.querySelector(".edit").addEventListener("click", () => {

            const newText = prompt("Edit Task", task.text);

            if (newText) {
                editTask(task.id, newText);
                renderTasks(searchText);
            }
        });
        taskList.appendChild(li);
    });
}