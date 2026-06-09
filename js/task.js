import { getTasks, saveTasks } from "./storage.js";

export function addTask(text, priority, dueDate) {
    const tasks = getTasks();

    tasks.push({
        id: Date.now(),
        text,
        completed: false,
        priority,
        dueDate
    });

    saveTasks(tasks);
}

export function deleteTask(id) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task.id !== id);
    saveTasks(tasks);
}

export function editTask(id, newText) {
    const tasks = getTasks();
    const task = tasks.find(task => task.id === id);
    if(task){
        task.text = newText;
    }
    saveTasks(tasks);
}

export function toggleTask(id) {
    const tasks = getTasks();
    const task = tasks.find(task => task.id === id);
    if(task){
        task.completed = !task.completed;
    }
    saveTasks(tasks);
}
