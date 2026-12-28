const BaseModel = require("./base.js");
const database = require("../db");
const sql = database.createTagStore();

class PostsModel extends BaseModel {
  static table = "post";
  static readAll(req, res) {
    try {
      const query = req.query;
      let data = {};
      if (!query["index"]) {
        data = sql.all`SELECT p.*, c.name as category_name FROM post AS p INNER JOIN category AS c on p.category_id = c.id LIMIT 3`;
      } else {
        const index = (parseInt(query.index) - 1) * 3;
        data = sql.all`SELECT p.*, c.name as category_name FROM post AS p INNER JOIN category AS c on p.category_id = c.id LIMIT 3 OFFSET ${index}`;
      }

      for (const d of data) {
        const id = d["id"];
        const tags = sql.all`SELECT t.id ,t.name as tag_name FROM post_tag AS po INNER JOIN tag AS t ON t.id = po.tag_id WHERE post_id = ${id}`;
        d.tags = tags;
      }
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

  static count(res) {
    try {
      let count = sql.get`SELECT (COUNT(*) + 2) / 3 AS total_pages FROM post`;
      res.status(200).json({
        total_pages: count["total_pages"],
      });
    } catch (error) {
      res.status(500).json({
        statusCode: 500,
        Message: error.message,
      });
    }
  }
}

module.exports = PostsModel;
