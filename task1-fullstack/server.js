const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// set template engine
app.set("view engine", "ejs");

// middleware
app.use(bodyParser.urlencoded({ extended: true }));

// home route
app.get("/", (req, res) => {
    res.render("index");
});

// form submit route
app.post("/submit", (req, res) => {

    const name = req.body.name;
    const email = req.body.email;
    const message = req.body.message;

    res.render("result", {
        name: name,
        email: email,
        message: message
    });

});

// start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});