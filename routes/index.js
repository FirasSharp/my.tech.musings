const express = require("express");
const router = express.Router();
const database = require("../db");
const auth = require("../libs/auth");
require("dotenv").config();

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
    const statement = database.prepare("SELECT * FROM category;");
    data = statement.all();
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
    const statement = database.prepare(
      `INSERT INTO category(name) VALUES ('${data.name}')`,
    );
    data = statement.run();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      Message: error.message,
    });
  }
});

module.exports = router;
