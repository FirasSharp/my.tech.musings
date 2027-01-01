const express = require("express");
const router = express.Router();
//const database = require("../db");
const auth = require("../libs/auth");
const { CategoriesModel, TagsModel, PostsModel } = require("../models");
require("dotenv").config();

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
  CategoriesModel.create(res, req.body);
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
  TagsModel.create(res, req.body);
});

/* Posts & Comments */

// Joins with Tags and Categories
router.get("/posts", async function (req, res, next) {
  PostsModel.readAll(req, res);
});

router.get("/posts/count", async function(req, res, next) {
  PostsModel.count(req, res)
})

router.get("/posts/:id", async function(req, res, next) {
  PostsModel.read(res)
})

module.exports = router;
