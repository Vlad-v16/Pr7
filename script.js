"use strict";

console.log("Підключено JavaScript для Практичної роботи №7");

const jsonString = '{"name": "Іван", "age": 30}';
const user = JSON.parse(jsonString);
console.log("Розпарсені дані:", user);

const newJson = JSON.stringify(user, null, 2);
console.log("Відформатований JSON:\n", newJson);

localStorage.setItem("username", "Іван");
console.log("Username:", localStorage.getItem("username"));

const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map(num => num * num);
console.log("Квадрати чисел:", squares);

const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Парні числа:", evenNumbers);

const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Сума чисел:", sum);

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

function loadTasks() {
    const tasksJSON = localStorage.getItem("tasks");
    return tasksJSON ? JSON.parse(tasksJSON) : [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    const tasks = loadTasks();
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task;
        li.setAttribute("data-index", index);
        li.style.cursor = "pointer"; // додаємо стиль для зручності натискання
        taskList.appendChild(li);
    });
}

addTaskButton.addEventListener("click", function() {
    const taskText = taskInput.value.trim();
    if (taskText !== "") {
        const tasks = loadTasks();
        tasks.push(taskText);
        saveTasks(tasks);
        displayTasks();
        taskInput.value = "";
    }
});

taskList.addEventListener("click", function(event) {
    if (event.target && event.target.nodeName === "LI") {
        const index = event.target.getAttribute("data-index");
        let tasks = loadTasks();
        tasks.splice(index, 1);
        saveTasks(tasks);
        displayTasks();
        console.log("Завдання видалено");
    }
});

displayTasks();