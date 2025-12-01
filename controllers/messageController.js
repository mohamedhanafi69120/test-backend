// controllers/messageController.js

// Contrôleur pour GET /api/message
function getMessage(req, res) {
  res.json({ message: "Bienvenue dans votre première API ! 🎉" });
}

// Contrôleur pour POST /api/envoyer
function envoyerMessage(req, res) {
  const messageRecu = req.body?.message;

  res.json({
    confirmation: "Message bien reçu !",
    contenu: messageRecu,
  });
}

// On exporte les fonctions pour pouvoir les utiliser ailleurs
module.exports = {
  getMessage,
  envoyerMessage,
};
