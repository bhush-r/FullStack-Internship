const express = require("express");

const logger = require("./middleware/logger");

const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(logger);

/* Simple Cache */

let cachedTime = null;
let cacheTimestamp = 0;

const CACHE_DURATION = 10000; // 10 seconds

app.get("/api/time", (req, res) => {

    const now = Date.now();

    if (cachedTime && (now - cacheTimestamp < CACHE_DURATION)) {

        return res.json({
            time: cachedTime,
            source: "cache"
        });

    }

    const newTime = new Date().toLocaleTimeString();

    cachedTime = newTime;
    cacheTimestamp = now;

    res.json({
        time: newTime,
        source: "server"
    });

});

/* Background Task */

setInterval(() => {

    console.log("Background job running:", new Date().toLocaleTimeString());

}, 15000);

app.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

});