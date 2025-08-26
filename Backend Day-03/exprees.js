const express = require("express");

const app = express();

// /home route
app.get('/home', (req, res) => {
  res.send("Welcome to the home page!");
});
// /about route
app.get('/about', (req, res) => {
  res.send("Welcome to the about page!");
});

// Start the server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
