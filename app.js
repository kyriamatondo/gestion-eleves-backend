// app.js
import express from "express";
import { testConnection, sequelize } from "./config/database.js";
import eleveRoutes from "./routes/eleveRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware de base pour comprendre le JSON
app.use(express.json());

// Routes
app.use("/api", eleveRoutes);

// Route de test simple
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenue dans l'API de gestion des élèves!",
    status: "OK",
  });
});

// Démarrage du serveur
const startServer = async () => {
  try {
    // Test de la connexion à la base de données
    await testConnection();

    // Synchronisation des modèles avec la base de données
    await sequelize.sync({ force: false });
    console.log("✅ Modèles synchronisés avec la base de données");

    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
      console.log("📚 Points de terminaison disponibles:");
      console.log("   POST   /api/eleves");
      console.log("   GET    /api/eleves");
      console.log("   GET    /api/eleves/:id");
      console.log("   PUT    /api/eleves/:id");
      console.log("   DELETE /api/eleves/:id");
    });
  } catch (error) {
    console.error("❌ Erreur lors du démarrage du serveur:", error);
  }
};

startServer();
