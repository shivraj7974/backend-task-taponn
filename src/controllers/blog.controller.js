const { success } = require("../utils/response");
const { error } = require("../utils/errors");
const blogService = require("../services/blog.service");
const admin = require("firebase-admin");

const createBlog = async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return error(res, 400, "Title and content are required");
  }

  const blog = {
    title,
    content,
    authorId: req.user.uid,
    authorEmail: req.user.email,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  };

  const doc = await blogService.createBlog(blog);
  return success(res, 201, "Blog created", { id: doc.id });
};

const listBlogs = async (req, res) => {
  const snapshot = await blogService.getBlogs();
  const blogs = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));

  return success(res, 200, "Blogs fetched", blogs);
};

const getBlogById = async (req, res) => {
  const doc = await blogService.getBlogById(req.params.id);

  if (!doc.exists) {
    return error(res, 404, "Blog not found");
  }

  return success(res, 200, "Blog fetched", {
    id: doc.id,
    ...doc.data(),
  });
};

module.exports = { createBlog, listBlogs, getBlogById };
