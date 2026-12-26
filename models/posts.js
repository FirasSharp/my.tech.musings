const BaseModel = require("./base.js");
const database = require("../db");
const sql = database.createTagStore();

class PostsModel extends BaseModel {
  static table = "post";
  static readAll(res) {
    try {
      let data = {};
      data = database.prepare(`
        SELECT p.*, c.name as category_name FROM post AS p 
        INNER JOIN category AS c on p.category_id = c.id`).all();
      for(const d of data) {
        d.tags = []
        const id = d["id"]
        const tags = database.prepare(`
          SELECT * FROM post_tag AS po
          INNER JOIN tag AS t ON t.id = po.tag_id
          WHERE post_id = ?`).all(id)
          for(const t of tags) {
            d.tags.push(t.name)
          }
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
