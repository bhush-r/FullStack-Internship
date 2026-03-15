const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const auth = require("./middleware/auth");

const app = express();
const PORT = 3000;

const SECRET = "supersecretkey";

app.use(express.json());
app.use(express.static("public"));

/* MongoDB connection */

mongoose.connect("mongodb://127.0.0.1:27017/authDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));


/* REGISTER */

app.post("/api/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.json({ message: "Registration successful" });

    } catch (err) {

        res.status(500).json({ message: "Server error" });

    }

});


/* LOGIN */

app.post("/api/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const valid = await bcrypt.compare(password, user.password);

        if (!valid) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1h" });

        res.json({ token });

    } catch (err) {

        res.status(500).json({ message: "Server error" });

    }

});


/* PROTECTED ROUTE */

app.get("/api/profile", auth, (req, res) => {

    res.json({
        message: "Welcome to your dashboard",
        userId: req.userId
    });

});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});