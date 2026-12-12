const express = require("express");
const router = express.Router();
const database = require("../db");

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});

router.get("/categories", function (req, res, next) {
  try {
    const statement = database.prepare("SELECT * FROM category;");
    const data = statement.get();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      Message: error.message,
    });
  }
});

module.exports = router;
