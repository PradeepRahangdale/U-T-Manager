const express = require("express");
const app = express();
const path = require("path");
const exphbs = require("express-handlebars");

// Routes
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");

// DB setup
const dbSetup = require("./models/db");
dbSetup(); // Call the DB connection function

// Body parsers (for form data and JSON)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Set static folder to serve JS, CSS, etc.
app.use(express.static("public")); // Beginner might skip path.join()

// Handlebars config
app.engine(
  "handlebars",
  exphbs.engine({
    partialsDir: __dirname + "/views/partials", // Simpler path
  })
);
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

// Routes
app.use("/users", userRoutes);
app.use("/tasks", taskRoutes);

// Home redirect
app.get("/", (req, res) => {
  res.redirect("/users");
});

// Start the server and Port
app.listen(4000, () => {
  console.log("Server is running on this http://localhost:4000");
});
