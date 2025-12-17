const express = require("express");
const router = express.Router();

const requireAuth = require("../middleware/requireAuth");
const {
  createBlog,
  listBlogs,
  getBlogById,
} = require("../controllers/blog.controller");

router.post("/", requireAuth, createBlog);
router.get("/", listBlogs);
router.get("/:id", getBlogById);

module.exports = router;
