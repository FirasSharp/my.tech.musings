const BaseModel = require("./base.js");
const database = require("../db");
const sql = database.createTagStore();

class PostsModel extends BaseModel {
  static table = "post";
  static readAll(req, res) {
    try {
      let data = {}; 
      data = sql.all`SELECT p.*, c.name as category_name FROM post AS p INNER JOIN category AS c on p.category_id = c.id`;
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
}

module.exports = PostsModel;
