
        
        document.addEventListener('DOMContentLoaded', loadTasks);

        function addTask() {
            const taskInput = document.getElementById('taskInput');
            const taskText = taskInput.value.trim();
            if (taskText === '') return;

            const taskList = document.getElementById('taskList');
            const li = document.createElement('li');
            li.innerHTML = `
                <input type="checkbox" onchange="toggleTask(this)">
                <span>${taskText}</span>
                <button onclick="deleteTask(this)">Delete</button>
            `;
            taskList.appendChild(li);
            taskInput.value = '';

            // Save to localStorage
            saveTask(taskText, false);
        }

        function toggleTask(checkbox) {
            const li = checkbox.parentElement;
            const taskText = li.querySelector('span').textContent;
            li.classList.toggle('completed', checkbox.checked);

            // Update localStorage
            updateTask(taskText, checkbox.checked);
        }

        function deleteTask(button) {
            const li = button.parentElement;
            const taskText = li.querySelector('span').textContent;
            li.remove();

            // Remove from localStorage
            removeTask(taskText);
        }

        function saveTask(taskText, completed) {
            let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks.push({ text: taskText, completed: completed });
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }

        function updateTask(taskText, completed) {
            let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks = tasks.map(task => 
                task.text === taskText ? { text: taskText, completed: completed } : task
            );
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }

        function removeTask(taskText) {
            let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks = tasks.filter(task => task.text !== taskText);
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }

        function loadTasks() {
            const taskList = document.getElementById('taskList');
            const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <input type="checkbox" onchange="toggleTask(this)" ${task.completed ? 'checked' : ''}>
                    <span>${task.text}</span>
                    <button onclick="deleteTask(this)">Delete</button>
                `;
                if (task.completed) {
                    li.classList.add('completed');
                }
                taskList.appendChild(li);
            });
        }

        document.getElementById('taskInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTask();
            }
        });
    