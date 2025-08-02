const { Model } = require("objection");
const Knex = require("knex");

function dbSetup() {
  const knex = Knex({
    client: "mysql2",
    connection: {
      host: "localhost",
      user: "root",
      password: "Pradeep@123",
      database: "pradeepdb",
    },
  });

  Model.knex(knex);
}

module.exports = dbSetup;
