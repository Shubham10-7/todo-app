const taskForm = document.getElementById('todoForm');
const tasksDiv = document.getElementById('tasks');
const darkModeBtn = document.getElementById('darkModeToggle');

// Dark mode toggle
darkModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Add a task dynamically (can later connect with API)
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const desc = document.getElementById('description').value;
    if (!title) return;

    const card = document.createElement('div');
    card.className = 'task-card';
    card.innerHTML = `
        <div>
            <strong>${title}</strong><br>
            <small>${desc}</small>
        </div>
        <div>
            <button onclick="this.parentElement.parentElement.remove()">🗑</button>
        </div>
    `;
    tasksDiv.appendChild(card);
    taskForm.reset();
});
