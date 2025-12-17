const express = require("express");

const authRoutes = require("./routes/auth.routes");
const blogRoutes = require("./routes/blog.routes");

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/blogs", blogRoutes);

module.exports = app;
