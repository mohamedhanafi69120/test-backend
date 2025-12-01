require("dotenv").config(); // 1) Charger .env
const connectDB = require("./config/db"); // 2) Importer connexion DB
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

connectDB(); // 3) Se connecter à MongoDB

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
const messageRoutes = require("./routes/messageRoutes");
app.use("/api", messageRoutes);

const userRoutes = require("./routes/userRoutes");
app.use("/api", userRoutes);

// 404 - route non trouvée (à placer APRÈS toutes les routes)
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    method: req.method,
    path: req.originalUrl,
  });
});

// Middleware global d'erreur (à placer APRÈS le 404)
app.use((err, req, res, next) => {
  console.error("🔥 ERREUR SERVER :", err);

  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

// Serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
