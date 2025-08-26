const express = require("express");
const authRoutes = require("./router/auth.routes");
const cookieParser = require("cookie-parser"); // ✅ fixed spelling

const app = express();

app.use(express.json());
app.use(cookieParser()); // ✅

app.use("/auth", authRoutes); // route prefix

module.exports = app;
