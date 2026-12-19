const express = require("express");
const router = express.Router();
const database = require("../db");
const auth = require("../libs/auth");
const { CategoriesModel, TagsModel } = require("../models");
require("dotenv").config();

/* Entry point, renders HTML page Router */
router.get("/", function (req, res, next) {
  res.sendFile("index.html");
});

/* Authentication Router */
router.post("/auth", auth.authn);

/* Categories Routers */
router.get("/categories", async function (req, res, next) {
  CategoriesModel.readAll(res);
});

router.get("/categories/:id", async function (req, res, next) {
  CategoriesModel.read(res, req.params.id);
});

router.delete("/categories/:id", auth.authz, async function (req, res, next) {
  CategoriesModel.delete(res, req.params.id);
});

router.post("/categories", auth.authz, async function (req, res, next) {
  CategoriesModel.create(res, req.body)
});

/*  Tags Router */

router.get("/tags", async function (req, res, next) {
  TagsModel.readAll(res);
});

router.get("/tags/:id", async function (req, res, next) {
  TagsModel.read(res, req.params.id);
});

router.delete("/tags/:id", auth.authz, async function (req, res, next) {
  TagsModel.delete(res, req.params.id);
});

router.post("/tags", auth.authz, async function (req, res, next) {
  TagsModel.create(res, req.body)
});

module.exports = router;
