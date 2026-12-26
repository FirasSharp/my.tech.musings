const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const database = new DatabaseSync("./mytechmusings.db");

try {
  const s = fs.readFileSync("./db/init.sql");
  database.exec(s.toString());
} catch (error) {
  console.error(error);
}

module.exports = database;
