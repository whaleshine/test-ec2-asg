const express = require("express");
const os = require("os");

export const app = express();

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