const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));

// Temporary storage
let users = [];

// Home route
app.get("/", (req, res) => {
    res.render("index", { error: null });
});

// Form submit
app.post("/submit", (req, res) => {

    const { name, email, age, message } = req.body;

    // Server side validation
    if (!name || !email || !age) {
        return res.render("index", { error: "All fields are required!" });
    }

    if (age < 18) {
        return res.render("index", { error: "Age must be above 18." });
    }

    // Store data temporarily
    const user = {
        name,
        email,
        age,
        message
    };

    users.push(user);

    res.render("success", { user });

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});