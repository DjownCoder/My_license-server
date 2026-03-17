const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

function loadLicenses() {
  const filePath = path.join(__dirname, "licenses.json");
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw);
}

app.get("/", (req, res) => {
  res.send("License server is running");
});

app.get("/check", (req, res) => {
  try {
    const key = req.query.key;

    if (!key) {
      return res.json({
        status: "invalid",
        message: "missing key"
      });
    }

    const licenses = loadLicenses();
    const lic = licenses[key];

    if (!lic) {
      return res.json({
        status: "invalid",
        message: "unknown key"
      });
    }

    return res.json({
      status: lic.status || "invalid",
      expiry: lic.expiry || "",
      account: lic.account || "",
      message: lic.message || ""
    });
  } catch (err) {
    return res.status(500).json({
      status: "invalid",
      message: "server error"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
