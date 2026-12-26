const database = require("../db");

class BaseModel {
  static table = "";
  static columns = [""];

  static readAll(res) {
    try {
      let data = {};
      data = database.prepare(`SELECT * FROM ${this.table}`).all();
      if (!data) {
        res.status(200).json({});
        return;
      }
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({
        statusCode: 500,
        Message: error.message,
      });
    }
  }

  static read(res, id) {
    try {
      if (!parseInt(id)) {
        throw new Error(
          "id parameter is either missing or it's of the wrong type, id needs to be an integer!",
        );
      }
      const statement = database.prepare(
        `SELECT * FROM ${this.table} WHERE id = ?`,
      );
      let data = statement.get(parseInt(id));
      if (!data) {
        res.status(200).json({});
        return;
      }
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({
        statusCode: 500,
        Message: error.message,
      });
    }
  }

  static create() {
    throw new Error("Not Implemented!");
  }

  static update() {
    throw new Error("Not Implemented!");
  }

  static delete(res, id) {
    try {
      if (!parseInt(id)) {
        throw new Error(
          "id parameter is either missing or it's of the wrong type, id needs to be an integer!",
        );
      }
      const statement = database.prepare(
        `DELETE FROM ${this.table} WHERE id = ?`,
      );
      statement.run(parseInt(id));
      res.status(204).send({});
    } catch (error) {
      res.status(500).json({
        statusCode: 500,
        Message: error.message,
      });
    }
  }
}

module.exports = BaseModel;
