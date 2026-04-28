const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Load tasks from LocalStorage on startup
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// User Story 2: Add task on Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && taskInput.value.trim() !== '') {
        e.preventDefault();
        const newTask = {
            id: Date.now(),
            text: taskInput.value.trim(),
            completed: false
        };
        tasks.push(newTask);
        taskInput.value = '';
        saveAndRender();
    }
});

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        
        li.innerHTML = `
            <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
            <div class="actions">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onclick="toggleTask(${task.id})">
                <span onclick="editTask(${task.id})">✏️</span>
                <span onclick="deleteTask(${task.id})">✖</span>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// User Story 3: Toggle Completion
window.toggleTask = (id) => {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveAndRender();
};

// User Story 4: Delete Task
window.deleteTask = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
};

// User Story 5: Update Task Name
window.editTask = (id) => {
    const task = tasks.find(t => t.id === id);
    const newName = prompt("Update task name:", task.text);
    if (newName !== null && newName.trim() !== "") {
        task.text = newName.trim();
        saveAndRender();
    }
};

// Initial Load
renderTasks();