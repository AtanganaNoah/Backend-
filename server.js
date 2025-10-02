// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";

import demandesRoutes from "./routes/demande.js";
import connexionRoutes from "./routes/connexion.js"; // nouvelle route connexion

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// 🔹 Routes
app.use("/api/demandes", demandesRoutes);
app.use("/api/connexion", connexionRoutes); // nouvelle route pour la connexion

// Construire l'URI MongoDB depuis le .env
const mongoUri = `mongodb://${process.env.DBHOST}:${process.env.DBPORT}/${process.env.DBNAME}`;
console.log("Tentative de connexion à MongoDB :", mongoUri);

// Connexion à MongoDB
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("Connecté à MongoDB :", mongoUri);
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Serveur démarré sur le port ${port}`);
    });
  })
  .catch(err => console.error("Erreur MongoDB:", err));
