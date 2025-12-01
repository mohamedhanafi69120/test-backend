// config/db.js
const mongoose = require("mongoose");

const mongoURI = process.env.MONGO_URI;

async function connectDB() {
  if (!mongoURI) {
    console.error("❌ MONGO_URI manquant dans .env");
    process.exit(1);
  }

  try {
    // Avec Mongoose 7+, pas d'options supplémentaires nécessaires
    await mongoose.connect(mongoURI);
    console.log("✅ MongoDB connecté avec succès !");
  } catch (err) {
    console.error("❌ Erreur de connexion à MongoDB :", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
