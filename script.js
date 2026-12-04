
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {

    let taskName = document.getElementById("task").value;
    let subject = document.getElementById("subject").value;
    let date = document.getElementById("date").value;

    if (taskName === "" || subject === "" || date === "") {
        alert("Please fill all fields!");
        return;
    }

    let newTask = {
        name: taskName,
        subject: subject,
        date: date,
        completed: false
    };

    tasks.push(newTask);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("task").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("date").value = "";

    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");

        li.innerHTML = `
            <div>
                <strong>${task.name}</strong><br>
                Subject: ${task.subject}<br>
                Date: ${task.date}
            </div>

            <div>
                <button onclick="completeTask(${index})">
                    ${task.completed ? "Completed" : "Complete"}
                </button>

                <button onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        if (task.completed) {
            li.style.backgroundColor = "#d9f7df";
        }

        list.appendChild(li);
    });

    updateDashboard();
}

function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

function updateDashboard() {

    let total = tasks.length;

    let completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    let pending = total - completed;

    document.getElementById("total").innerText = total;
    document.getElementById("completed").innerText = completed;
    document.getElementById("pending").innerText = pending;
}

// Display saved tasks when website opens
displayTasks();
