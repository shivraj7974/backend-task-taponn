const { auth } = require("../services/firebase.service");
const { error } = require("../utils/errors");

const requireAuth = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return error(res, 401, "Unauthorized");
    }

    const token = header.split(" ")[1];
    const decoded = await auth.verifyIdToken(token);

    req.user = {
      uid: decoded.uid,
      email: decoded.email,
    };

    next();
  } catch (err) {
    return error(res, 401, "Invalid or expired token");
  }
};

module.exports = requireAuth;
