const { db } = require("./firebase.service");

const blogRef = db.collection("blogs");

const createBlog = (data) => blogRef.add(data);

const getBlogs = () =>
  blogRef.orderBy("createdAt", "desc").limit(20).get();

const getBlogById = (id) => blogRef.doc(id).get();

module.exports = { createBlog, getBlogs, getBlogById };
