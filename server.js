const express = require("express");

const app = express();

app.use(express.json());

app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.post("/api/chat", async (req, res) => {
    console.log(req.body);

    res.json({
        success: true,
        message: "Backend OK",
        received: req.body
    });
});

app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});