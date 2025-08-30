// app.js
const express = require("express");
const app = express();
const PORT = 3000;

// Some random quotes
const quotes = [
  "Code is like humor. When you have to explain it, it’s bad.",
  "Experience is the name everyone gives to their mistakes.",
  "Make it work, make it right, make it fast.",
  "Simplicity is the soul of efficiency.",
  "Before software can be reusable it first has to be usable."
];

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to Random App.js 🚀");
});

// Random quote route
app.get("/quote", (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[randomIndex] });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
