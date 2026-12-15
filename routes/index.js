const express = require("express");
const router = express.Router();
const database = require("../db");
const auth = require("./auth");
require("dotenv").config();

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", { title: "Express" });
});

router.post("/auth", auth.authn);

router.get("/categories", function (req, res, next) {
  try {
    let data = {};
    const statement = database.prepare("SELECT * FROM category;");
    data = statement.get();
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

module.exports = router;
