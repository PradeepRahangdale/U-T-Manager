const Task = require("../models/Task");
const User = require("../models/User");
const ExcelJS = require("exceljs");

// Show the add task form
exports.getAddTask = async (req, res) => {
  try {
    const allUsers = await User.query();
    res.render("tasks/add", { users: allUsers });
  } catch (error) {
    console.log("Error fetching users:", error);
    res.send("Something went wrong");
  }
};

// Handle form submission for adding a task
exports.postAddTask = async (req, res) => {
  const { user_id, task_name, task_type } = req.body;

  try {
    await Task.query().insert({
      user_id: user_id,
      task_name: task_name,
      task_type: task_type,
    });

    res.redirect("/users");
  } catch (err) {
    console.log("Error while adding task:", err);
    res.send("Failed to add task");
  }
};

// API: Get tasks of a specific user
exports.getUserTasks = async (req, res) => {
  const userId = req.params.id;

  try {
    const userTasks = await Task.query().where("user_id", userId);
    res.json(userTasks);
  } catch (err) {
    console.log("Error getting tasks:", err);
    res.json([]);
  }
};

// Export users and tasks to Excel
exports.exportToExcel = async (req, res) => {
  try {
    const usersWithTasks = await User.query().withGraphFetched("tasks");

    const wb = new ExcelJS.Workbook();
    const userSheet = wb.addWorksheet("Users");
    const taskSheet = wb.addWorksheet("Tasks");

    // Add headers
    userSheet.addRow(["ID", "Name", "Email", "Mobile"]);
    taskSheet.addRow(["ID", "Task Name", "Task Type", "User ID"]);

    // Add user data
    usersWithTasks.forEach((user) => {
      userSheet.addRow([user.id, user.name, user.email, user.mobile]);

      // Add related tasks
      if (user.tasks && user.tasks.length > 0) {
        user.tasks.forEach((task) => {
          taskSheet.addRow([task.id, task.task_name, task.task_type, user.id]);
        });
      }
    });

    // Set headers to download
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=users_tasks.xlsx"
    );

    await wb.xlsx.write(res);
    res.end();
  } catch (err) {
    console.log("Excel export error:", err);
    res.send("Error exporting Excel");
  }
};
