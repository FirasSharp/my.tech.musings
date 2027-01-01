const BaseModel = require("./base.js");
const database = require("../db");
const sql = database.createTagStore();

class PostsModel extends BaseModel {
  static table = "post";
  static readAll(req, res) {
    try {
      const urlQuery = req.query;
      let data = {};
      let query =
        "SELECT p.*, c.name as category_name FROM post AS p INNER JOIN category AS c on p.category_id = c.id";

      // filtering
      if (urlQuery["search"]) {
        const searchQuery = urlQuery["search"].trim().replace(/^"(.*)"$/, "$1"); // replace double quotes to make it valid
        const escQuery = searchQuery.replaceAll(/[\\%_]/g, "\\$&"); // char escape
        query = `${query} WHERE (p.title LIKE '%${escQuery}%' OR p.content LIKE '%${escQuery}%')`;
      }

      // paging
      query = `${query} LIMIT 3`;
      if (urlQuery["index"]) {
        const index = (parseInt(urlQuery.index) - 1) * 3;
        query = `${query} OFFSET ${index}`;
      }

      data = database.prepare(query).all();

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

  static count(req, res) {
    try {
      const urlQuery = req.query;
      let query = `SELECT (COUNT(*) + 2) / 3 AS total_pages FROM post`;
      if (urlQuery["search"]) {
        const searchQuery = urlQuery["search"].trim().replace(/^"(.*)"$/, "$1");
        const escQuery = searchQuery.replaceAll(/[\\%_]/g, "\\$&"); 
        query = `${query} WHERE (title LIKE '%${escQuery}%' OR content LIKE '%${escQuery}%')`;
      }

      const count = database.prepare(query).get();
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
