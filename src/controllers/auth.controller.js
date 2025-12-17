const axios = require("axios");
const { auth } = require("../services/firebase.service");
const { success } = require("../utils/response");
const { error } = require("../utils/errors");
const { FIREBASE_API_KEY } = require("../config/env");

const signup = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return error(res, 400, "Email and password are required");
  }

  try {
    const user = await auth.createUser({ email, password });
    return success(res, 201, "User created", {
      uid: user.uid,
      email: user.email,
    });
  } catch (err) {
    return error(res, 400, err.message);
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return error(res, 400, "Email and password are required");
  }

  try {
    const response = await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`,
      { email, password, returnSecureToken: true }
    );

    return success(res, 200, "Login successful", {
      idToken: response.data.idToken,
    });
  } catch (err) {
    return error(res, 401, "Invalid credentials");
  }
};

const me = async (req, res) => {
  return success(res, 200, "User details", req.user);
};

module.exports = { signup, login, me };
