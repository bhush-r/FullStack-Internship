const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");

loadTasks();

/* Fetch tasks */

async function loadTasks() {

    const res = await fetch("/api/tasks");

    const tasks = await res.json();

    taskList.innerHTML = "";

    tasks.forEach(task => {

        let li = document.createElement("li");

        li.innerHTML = `
${task.title}
<span class="delete" onclick="deleteTask(${task.id})">Delete</span>
`;

        taskList.appendChild(li);

    });

}

/* Add task */

async function addTask() {

    const title = taskInput.value;

    if (title === "") return;

    await fetch("/api/tasks", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({ title })

    });

    taskInput.value = "";

    loadTasks();

}

/* Delete task */

async function deleteTask(id) {

    await fetch(`/api/tasks/${id}`, {
        method: "DELETE"
    });

    loadTasks();

}