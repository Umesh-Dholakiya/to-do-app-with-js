// API base URL - adjust this if your backend is running on a different port
const API_BASE_URL = 'http://localhost:5000/api/todos';

// DOM elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todosList = document.getElementById('todosList');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');

// State to track editing
let editingId = null;

// Show loading indicator
function showLoading(show) {
    loadingElement.style.display = show ? 'block' : 'none';
}

// Show error message
function showError(message) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    
    // Hide error after 5 seconds
    setTimeout(() => {
        errorElement.style.display = 'none';
    }, 5000);
}

// Hide error message
function hideError() {
    errorElement.style.display = 'none';
}

// Fetch all todos from the API
async function fetchTodos() {
    showLoading(true);
    hideError();
    
    try {
        const response = await fetch(API_BASE_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
            renderTodos(result.data);
        } else {
            throw new Error(result.message || 'Failed to fetch todos');
        }
    } catch (error) {
        console.error('Error fetching todos:', error);
        showError(`Error fetching todos: ${error.message}`);
    } finally {
        showLoading(false);
    }
}

// Add a new todo
async function addTodo() {
    const title = todoInput.value.trim();
    
    if (!title) {
        showError('Please enter a task title');
        return;
    }
    
    // Disable button and clear input during API call
    addBtn.disabled = true;
    addBtn.textContent = 'Adding...';
    
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title })
        });
        
        const result = await response.json();
        
        if (result.success) {
            todoInput.value = '';
            fetchTodos(); // Refresh the list
        } else {
            throw new Error(result.message || 'Failed to add todo');
        }
    } catch (error) {
        console.error('Error adding todo:', error);
        showError(`Error adding todo: ${error.message}`);
    } finally {
        addBtn.disabled = false;
        addBtn.textContent = 'Add Task';
    }
}

// Update a todo
async function updateTodo(id, title, completed) {
    try {
        // Prepare update object - only include fields that are provided
        const updateData = {};
        if (title !== null && title !== undefined) updateData.title = title;
        if (completed !== null && completed !== undefined) updateData.completed = completed;

        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateData)
        });
        
        const result = await response.json();
        
        if (result.success) {
            fetchTodos(); // Refresh the list
        } else {
            throw new Error(result.message || 'Failed to update todo');
        }
    } catch (error) {
        console.error('Error updating todo:', error);
        showError(`Error updating todo: ${error.message}`);
    }
}

// Delete a todo
async function deleteTodo(id) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        
        const result = await response.json();
        
        if (result.success) {
            fetchTodos(); // Refresh the list
        } else {
            throw new Error(result.message || 'Failed to delete todo');
        }
    } catch (error) {
        console.error('Error deleting todo:', error);
        showError(`Error deleting todo: ${error.message}`);
    }
}

// Toggle todo completion status
function toggleTodoStatus(id, completed) {
    updateTodo(id, null, !completed);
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
        showError('Task title cannot be empty');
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
        li.setAttribute('data-id', todo._id);
        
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
            toggleTodoStatus(todo._id, todo.completed);
        });
        
        todoText.addEventListener('dblclick', () => {
            startEditing(todo._id, todo.title);
        });
        
        editBtn.addEventListener('click', () => {
            startEditing(todo._id, todo.title);
        });
        
        deleteBtn.addEventListener('click', () => {
            deleteTodo(todo._id);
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

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    fetchTodos();
});