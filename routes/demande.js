// backend/routes/demande.js
import express from "express";
import Demande from "../models/Demande.js";
import bcrypt from "bcrypt";

const router = express.Router();

// ✅ Création d’une demande (avec hash du mot de passe)
router.post("/", async (req, res) => {
  try {
    const { motDePasse, ...autresInfos } = req.body;
    const hashedPassword = await bcrypt.hash(motDePasse, 10);

    const nouvelleDemande = new Demande({
      ...autresInfos,
      motDePasse: hashedPassword,
      status: req.body.status || "en attente",
    });

    await nouvelleDemande.save();
    res.status(201).json(nouvelleDemande);
  } catch (error) {
    console.error("Erreur enregistrement :", error);
    res.status(500).json({ message: "Erreur enregistrement", error });
  }
});

// ✅ Récupération des demandes (hors validées)
router.get("/", async (req, res) => {
  try {
    const demandes = await Demande.find({ status: { $ne: "validée" } });
    res.json(demandes);
  } catch (error) {
    console.error("Erreur récupération demandes :", error);
    res.status(500).json({ message: "Erreur récupération demandes", error });
  }
});

// ✅ Mise à jour du statut d’une demande
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const updatedDemande = await Demande.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedDemande) {
      return res.status(404).json({ message: "Demande non trouvée" });
    }

    res.json(updatedDemande);
  } catch (error) {
    console.error("Erreur mise à jour demande :", error);
    res.status(500).json({ message: "Erreur mise à jour", error });
  }
});

export default router;
