const BaseModel = require("./base.js");
const database = require("../db");
const sql = database.createTagStore();

class PostsModel extends BaseModel {
  static table = "post";
}

module.exports = CategoriesModel;
