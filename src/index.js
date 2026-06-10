const express = require("express");
const os = require("os");

const app = express();

app.get("/health", (req, res) => {
  res.send("Hello World");
});

app.get("/cpu", (req, res) => {
  for (let i = 0; i < 1000000000; i++) {
    Math.random();
  }
  res.send("Hello World");
});

app.get("/host", (req, res) => {
  res.send(os.hostname());
});

app.get("/ip", (req, res) => {
  res.send(req.ip);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

module.exports = app;
