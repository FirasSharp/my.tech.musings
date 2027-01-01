const { DatabaseSync } = require("node:sqlite");
const fs = require("node:fs");
const fileExists = fs.existsSync("./mytechmusings.db"); // we store the state if file exists or not before opening the stream
var database = new DatabaseSync("./mytechmusings.db"); // we open the stream

if (!fileExists) {
  try {
    const init = fs.readFileSync("./db/init.sql");
    database.exec(init.toString());
    const mockData = fs.readFileSync("./db/mock_data.sql");
    database.exec(mockData.toString());
  } catch (error) {
    console.error(error);
  }
}

module.exports = database;
