// routes/userRoutes.js
const express = require("express");
const router = express.Router();

const {
  listUsers,
  getUserById,
  createUser,
} = require("../controllers/userController");

// GET /api/users — liste tous les utilisateurs
router.get("/users", listUsers);

// GET /api/users/:id — récupère un utilisateur par son id
router.get("/users/:id", getUserById);

// POST /api/users — crée un utilisateur
router.post("/users", createUser);

module.exports = router;
