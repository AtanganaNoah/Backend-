// backend/routes/connexion.js
import express from "express";
import Demande from "../models/Demande.js";
import bcrypt from "bcrypt";

const router = express.Router();

// ✅ Route login pour que les utilisateurs validés puissent se connecter
router.post("/", async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    // Cherche la demande validée correspondant à l'email
    const demande = await Demande.findOne({ email, status: "validée" });
    if (!demande) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    // Vérifie le mot de passe
    const validPassword = await bcrypt.compare(motDePasse, demande.motDePasse);
    if (!validPassword) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }

    res.json({ message: "Connexion réussie", user: demande });
  } catch (error) {
    console.error("Erreur login :", error);
    res.status(500).json({ message: "Erreur serveur", error });
  }
});

export default router;
