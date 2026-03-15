const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let tasks = [];
let idCounter = 1;

/* GET all tasks */

app.get("/api/tasks", (req, res) => {
    res.json(tasks);
});

/* CREATE task */

app.post("/api/tasks", (req, res) => {

    const newTask = {
        id: idCounter++,
        title: req.body.title
    };

    tasks.push(newTask);

    res.json(newTask);

});

/* UPDATE task */

app.put("/api/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    task.title = req.body.title;

    res.json(task);

});

app.delete("/api/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    tasks = tasks.filter(t => t.id !== id);

    res.json({ message: "Task deleted" });

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});