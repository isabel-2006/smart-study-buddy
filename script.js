let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    if (tasks.length === 0) {
        list.innerHTML = "<p>No tasks yet 😴</p>";
        return;
    }

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <div class="task-title">${task.title}</div>
            <div class="task-date">📅 ${task.deadline}</div>
            <div class="task-actions">
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>
        `;

        list.appendChild(li);
    });
}

function addTask() {
    let title = document.getElementById("taskInput").value;
    let deadline = document.getElementById("dateInput").value;

    if (title === "" || deadline === "") {
        alert("Please enter task and date!");
        return;
    }

    let task = {
        title: title,
        deadline: deadline,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();

    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Load tasks on page start
renderTasks();