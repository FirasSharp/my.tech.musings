const BaseModel = require("./base.js");
const database = require("../db");
const sql = database.createTagStore();

class TagsModel extends BaseModel {
  static table = "tag";
  static columns = ["id", "name"];

  static create(res, body) {
    try {
      let data = body;
      const result = sql.run`INSERT INTO tag(name) VALUES (${data.name})`;
      data["id"] = result.lastInsertRowid;
      res.status(201).json(data);
    } catch (error) {
      res.status(500).json({
        statusCode: 500,
        Message: error.message,
      });
    }
  }
}

module.exports = TagsModel;
