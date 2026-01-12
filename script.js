const taskinput = document.getElementById("taskinput");
const addTaskBtn = document.getElementById("addTaskBtn");
const tasklist = document.getElementById("tasklist");

// 1. Al cargar la página, recuperamos las tareas guardadas
document.addEventListener("DOMContentLoaded", getTasks);

addTaskBtn.addEventListener("click", addTask);

function addTask() {
    if (taskinput.value.trim() === "") return;

    // Crear la tarea en la interfaz
    createTaskElement(taskinput.value);

    // Guardar en el almacenamiento local (Navegador)
    saveLocalTasks(taskinput.value);

    taskinput.value = "";
}

function createTaskElement(taskText) {
    const li = document.createElement("li");
    li.innerText = taskText;

    // BOTÓN ELIMINAR
    const delBtn = document.createElement("button");
    delBtn.innerText = "X";
    delBtn.onclick = () => {
        li.remove();
        removeLocalTasks(taskText);
    };

    // MARCAR COMPLETADA (Toggle)
    li.onclick = () => {
        li.classList.toggle("completed");
    };

    li.appendChild(delBtn);
    tasklist.appendChild(li);
}

// --- FUNCIONES DE ALMACENAMIENTO (LocalStorage) ---

function saveLocalTasks(task) {
    let tasks = localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasks() {
    let tasks = localStorage.getItem("tasks") ? JSON.parse(localStorage.getItem("tasks")) : [];
    tasks.forEach(task => createTaskElement(task));
}

function removeLocalTasks(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    const index = tasks.indexOf(task);
    tasks.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}