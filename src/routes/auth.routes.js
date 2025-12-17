const express = require("express");
const router = express.Router();

const { signup, login, me } = require("../controllers/auth.controller");
const requireAuth = require("../middleware/requireAuth");

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", requireAuth, me);

module.exports = router;
