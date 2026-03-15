const express = require("express");
const fetch = require("node-fetch");

const app = express();
const PORT = 3000;

app.use(express.static("public"));

const API_KEY = "7ad8b8c46bab16ea95991432ac6419b2";

app.get("/api/weather/:city", async (req, res) => {

    try {

        const city = req.params.city;

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        const data = await response.json();

        if (data.cod !== 200) {
            return res.json({ message: "City not found" });
        }

        res.json({
            city: data.name,
            temperature: data.main.temp,
            condition: data.weather[0].description
        });

    } catch (err) {

        console.log(err);
        res.json({ message: "Server error" });

    }

});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});