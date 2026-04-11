// DOM Elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const filters = document.querySelectorAll(".filter");
const clearCompletedBtn = document.getElementById("clear-completed");

// State
let todos = [];
let currentFilter = "all";

// Functions
function createTodoElement(todo) {
    const li = document.createElement("li");
    li.classList.add("todo-item");
    li.dataset.id = todo.id;

    li.innerHTML = `
        <span class="task-text ${todo.completed ? "completed" : ""}">
            ${todo.text}
        </span>
        <button class="delete">×</button>
    `;

    return li;
}   

function renderTodos() {
    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    filteredTodos.forEach(todo => {
        const li = createTodoElement(todo);
        todoList.appendChild(li);
    });

    updateStats();
}

function addTodo(text) {
    const todo = {
        id: Date.now(),
        text,
        completed: false
    };

    todos.push(todo);
    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map(todo => {
        if (todo.id == id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });

    renderTodos();
}
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id != id);
    renderTodos();
}
function updateStats() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    itemsLeft.textContent = `${activeCount} items left`;
}

function filterTodos(filter) {
    currentFilter = filter;
    renderTodos();
}

// Event Listener
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") return;

    addTodo(text);

    input.value = "";
});

todoList.addEventListener("click", function(event) {
    const li = event.target.closest(".todo-item");
    if (!li) return;

    const id = li.dataset.id;

    // Delete button
    if (event.target.classList.contains("delete")) {
        deleteTodo(id);
    }

    // Toggle complete
    if (event.target.classList.contains("task-text")) {
        toggleTodo(id);
    }
});

filters.forEach(btn => {
    btn.addEventListener("click", () => {
        filters.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        filterTodos(btn.dataset.filter);
    });
});

// Initialize
clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.completed);
    renderTodos();
});