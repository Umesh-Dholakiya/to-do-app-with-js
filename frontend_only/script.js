// State to track editing
let editingId = null;

// DOM elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todosList = document.getElementById('todosList');

// Load todos from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
});

// Get todos from localStorage
function getTodos() {
    const todos = localStorage.getItem('todos');
    return todos ? JSON.parse(todos) : [];
}

// Save todos to localStorage
function saveTodos(todos) {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Load and render todos
function loadTodos() {
    const todos = getTodos();
    renderTodos(todos);
}

// Add a new todo
function addTodo() {
    const title = todoInput.value.trim();
    
    if (!title) {
        alert('Please enter a task title');
        return;
    }
    
    const todos = getTodos();
    const newTodo = {
        id: Date.now().toString(), // Generate a unique ID
        title: title,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    todos.push(newTodo);
    saveTodos(todos);
    renderTodos(todos);
    
    // Clear input
    todoInput.value = '';
}

// Update a todo
function updateTodo(id, title, completed) {
    const todos = getTodos();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex !== -1) {
        todos[todoIndex].title = title !== undefined ? title : todos[todoIndex].title;
        todos[todoIndex].completed = completed !== undefined ? completed : todos[todoIndex].completed;
        saveTodos(todos);
        renderTodos(todos);
    }
}

// Delete a todo
function deleteTodo(id) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }
    
    const todos = getTodos();
    const updatedTodos = todos.filter(todo => todo.id !== id);
    saveTodos(updatedTodos);
    renderTodos(updatedTodos);
}

// Toggle todo completion status
function toggleTodoStatus(id, completed) {
    updateTodo(id, undefined, !completed);
}

// Start editing a todo
function startEditing(id, currentTitle) {
    editingId = id;
    
    // Find the todo item and replace the text with an input field
    const todoItem = document.querySelector(`[data-id="${id}"]`);
    const todoText = todoItem.querySelector('.todo-text');
    const actionsContainer = todoItem.querySelector('.todo-actions');
    
    // Create edit input
    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'edit-input';
    editInput.value = currentTitle;
    editInput.maxLength = 100;
    
    // Create save button
    const saveBtn = document.createElement('button');
    saveBtn.className = 'edit-btn';
    saveBtn.textContent = 'Save';
    
    // Replace the todo text with input and buttons
    todoText.replaceWith(editInput);
    
    // Clear actions container and add new buttons
    actionsContainer.innerHTML = '';
    actionsContainer.appendChild(editInput);
    actionsContainer.appendChild(saveBtn);
    
    // Add event listener to save button
    saveBtn.addEventListener('click', () => saveEdit(id, editInput.value));
    
    // Also save when pressing Enter
    editInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveEdit(id, editInput.value);
        }
    });
    
    // Focus the input
    editInput.focus();
}

// Save the edited todo
function saveEdit(id, newTitle) {
    if (!newTitle.trim()) {
        alert('Task title cannot be empty');
        return;
    }
    
    // Get the current completion status
    const todoItem = document.querySelector(`[data-id="${id}"]`);
    const checkbox = todoItem.querySelector('.todo-checkbox');
    const isCompleted = checkbox.checked;
    
    updateTodo(id, newTitle, isCompleted);
    editingId = null; // Reset editing state
}

// Render todos to the DOM
function renderTodos(todos) {
    todosList.innerHTML = '';
    
    if (todos.length === 0) {
        todosList.innerHTML = '<p class="no-todos">No tasks yet. Add one above!</p>';
        return;
    }
    
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.setAttribute('data-id', todo.id);
        
        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text ${todo.completed ? 'completed' : ''}">${escapeHtml(todo.title)}</span>
            <div class="todo-actions">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;
        
        // Add event listeners
        const checkbox = li.querySelector('.todo-checkbox');
        const todoText = li.querySelector('.todo-text');
        const editBtn = li.querySelector('.edit-btn');
        const deleteBtn = li.querySelector('.delete-btn');
        
        checkbox.addEventListener('change', () => {
            toggleTodoStatus(todo.id, todo.completed);
        });
        
        todoText.addEventListener('dblclick', () => {
            startEditing(todo.id, todo.title);
        });
        
        editBtn.addEventListener('click', () => {
            startEditing(todo.id, todo.title);
        });
        
        deleteBtn.addEventListener('click', () => {
            deleteTodo(todo.id);
        });
        
        todosList.appendChild(li);
    });
}

// Helper function to escape HTML to prevent XSS
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Event listeners
addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});