document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const taskCount = document.getElementById('taskCount');
    const clearAllBtn = document.getElementById('clearAllBtn');
    const header = document.getElementById('main-header');

    // Function to update the task counter
    const updateCounter = () => {
        const count = taskList.children.length;
        taskCount.innerText = `${count} tasks total`;
    };

    // Function to add a new task
    const addTask = () => {
        const text = taskInput.value.trim();
        
        if (text === "") {
            alert("Please enter a task!");
            return;
        }

        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <span>${text}</span>
            <button class="delete-btn">Delete</button>
        `;

        // Delete button logic
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
            updateCounter();
        });

        taskList.appendChild(li);
        taskInput.value = ""; // Clear input
        updateCounter();
    };

    // Event Listeners
    addTaskBtn.addEventListener('click', addTask);

    // Allow pressing "Enter" to add task
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    clearAllBtn.addEventListener('click', () => {
        if (confirm("Clear all tasks?")) {
            taskList.innerHTML = "";
            updateCounter();
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = "0.5rem 2rem";
        } else {
            header.style.padding = "1rem 2rem";
        }
    });
});