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
router.get("/categories", async function (req, res, next) {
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

router.get("/categories/:id", async function (req, res, next) {
  try {
    const id = req.params.id;
    if (!parseInt(req.params.id)) {
      throw new Error(
        "id parameter is either missing or it's of the wrong type, id needs to be an integer!",
      );
    }
    let data = sql.get`SELECT * FROM category WHERE id = ${parseInt(req.params.id)}`;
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

router.post("/categories", async function (req, res, next) {
  try {
    let data = req.body;
    const result = sql.run`INSERT INTO category(name) VALUES (${data.name})`;
    data["id"] = result.lastInsertRowid;
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      Message: error.message,
    });
  }
});

router.delete("/categories/:id", async function (req, res, next) {
  try {
    const id = req.params.id;
    if (!parseInt(req.params.id)) {
      throw new Error(
        "id parameter is either missing or it's of the wrong type, id needs to be an integer!",
      );
    }
    sql.run`DELETE FROM category WHERE id = ${id}`;
    res.status(204).send({});
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      Message: error.message,
    });
  }
});

module.exports = router;
