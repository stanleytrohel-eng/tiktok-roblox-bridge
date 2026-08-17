const express = require("express");

const app = express();
app.use(express.json());

let latestComment = null;

app.get("/", (req, res) => {
    res.send("TikTok Roblox Bridge is running!");
});

app.post("/comments", (req, res) => {
    const { username } = req.body;

    if (!username) {
        return res.status(400).json({
            error: "username missing"
        });
    }

    latestComment = {
        username: username,
        timestamp: Date.now()
    };

    console.log("Nouveau pseudo Roblox :", username);

    res.json({
        success: true,
        username: username
    });
});

app.get("/comments", (req, res) => {
    res.json(latestComment || {});
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
