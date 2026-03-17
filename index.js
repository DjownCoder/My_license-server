const express = require("express");
const app = express();

app.get("/check", (req, res) => {
    const key = req.query.key;

    if (key === "TEST123")
    {
        return res.json({
            status: "valid",
            expiry: "2026-04-30",
            account: "12345678"
        });
    }

    return res.json({ status: "invalid" });
});

app.listen(3000, () => console.log("Server running"));
