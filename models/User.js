const { Model } = require("objection");

// User model connected to 'users' table
class User extends Model {
  // Define the table name
  static get tableName() {
    return "users"; // Matches table in MySQL
  }

  // Define relation with Task model
  static get relationMappings() {
    // Require Task model here to avoid circular import issues
    const Task = require("./Task");

    return {
      tasks: {
        relation: Model.HasManyRelation, // One user has many tasks
        modelClass: Task, // Related model
        join: {
          from: "users.id", // Primary key in users table
          to: "tasks.user_id", // Foreign key in tasks table
        },
      },
    };
  }
}

module.exports = User;
