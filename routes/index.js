const express = require("express");
const router = express.Router();
const database = require("../db");
const auth = require("../libs/auth");
require("dotenv").config();
const sql = database.createTagStore();

/* Entry point, renders HTML page*/
router.get("/", function (req, res, next) {
  res.render("index.html");
});

/* Authentication router */
router.post("/auth", auth.authn);

/* Categories Routers */
router.get("/categories", function (req, res, next) {
  try {
    let data = {};
    data = sql.all`SELECT * FROM category`;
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
});

router.post("/categories", function (req, res, next) {
  try {
    let data = req.body;
    const result = sql.run`INSERT INTO category(name) VALUES (${data.name})`;
    data["id"] = result.lastInsertRowid
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      Message: error.message,
    });
  }
});

module.exports = router;
