// module.exports = router;

// routes/messageRoutes.js
const express = require("express");
const router = express.Router();

// On importe les fonctions du controller
const {
  getMessage,
  envoyerMessage,
} = require("../controllers/messageController");

// GET /api/message
router.get("/message", getMessage);

// POST /api/envoyer
router.post("/envoyer", envoyerMessage);

module.exports = router;
