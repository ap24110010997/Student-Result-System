const router = require("express").Router();
const mongoose = require("mongoose");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { findDemoUser, publicUser } = require("../demoData");

const isDatabaseConnected = () => mongoose.connection.readyState === 1;

// REGISTER
router.post("/register", async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      error: "Registration requires MongoDB. Demo login is still available."
    });
  }

  const userData = {
    ...req.body,
    username: req.body.username?.trim(),
    password: req.body.password?.trim()
  };

  const hashed = await bcrypt.hash(userData.password, 10);

  const user = new User({ ...userData, password: hashed });
  await user.save();

  res.json(user);
});

// LOGIN
router.post("/login", async (req, res) => {
  const username = req.body.username?.trim();
  const password = req.body.password?.trim();

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  if (!isDatabaseConnected()) {
    const demoUser = findDemoUser(username);

    if (!demoUser || demoUser.password !== password) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    return res.json(publicUser(demoUser));
  }

  const user = await User.findOne({ username });
  if (!user) return res.status(401).json({ error: "Invalid username or password" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: "Invalid username or password" });

  res.json({
    id: user._id,
    username: user.username,
    role: user.role,
    rollNumber: user.rollNumber
  });
});

module.exports = router;
