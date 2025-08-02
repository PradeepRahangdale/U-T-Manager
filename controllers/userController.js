const User = require("../models/User");

// Get all users with their tasks
exports.getAllUsers = async (req, res) => {
  try {
    const allUsers = await User.query().withGraphFetched("tasks");
    res.status(200).render("users/index", { users: allUsers });
  } catch (err) {
    console.log("Error fetching users:", err);
    res.status(500).send("Error loading users");
  }
};

// Show form to add a user
exports.getAddUser = (req, res) => {
  res.status(200).render("users/add");
};

// Add a new user to the database
exports.postAddUser = async (req, res) => {
  const name = req.body.name;
  const email = req.body.email;
  const mobile = req.body.mobile;

  try {
    await User.query().insert({
      name: name,
      email: email,
      mobile: mobile,
    });

    res.status(201).redirect("/users"); // 201 for created
  } catch (error) {
    console.log("Error adding user:", error);
    res.status(400).send("Failed to add user"); // 400 for bad request
  }
};
