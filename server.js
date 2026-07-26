const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend OK !");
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