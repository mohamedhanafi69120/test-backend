// controllers/userController.js

const User = require("../models/User");

// GET /api/users
async function listUsers(req, res) {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    console.error("Erreur listUsers :", err);
    res.status(500).json({ error: "Server error" });
  }
}

// GET /api/users/:id
async function getUserById(req, res) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    console.error("Erreur getUserById :", err);
    res.status(400).json({ error: "Invalid id" });
  }
}

// POST /api/users
async function createUser(req, res) {
  try {
    const { name, email } = req.body || {};

    if (!name || !email) {
      return res.status(400).json({ error: "name et email sont requis" });
    }

    const user = await User.create({ name, email });
    res.status(201).json(user);
  } catch (err) {
    console.error("Erreur createUser :", err);

    if (err && err.code === 11000) {
      return res.status(409).json({ error: "email déjà utilisé" });
    }

    res.status(500).json({ error: err.message || "Server error" });
  }
}

module.exports = { listUsers, getUserById, createUser };
