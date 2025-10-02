import Demande from "../models/Demande.js";

// Récupérer toutes les demandes
export const getDemandes = async (req, res) => {
  try {
    const demandes = await Demande.find();
    res.json(demandes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Créer une nouvelle demande
export const createDemande = async (req, res) => {
  try {
    const newDemande = new Demande(req.body);
    await newDemande.save();
    res.status(201).json(newDemande);
  } catch (err) {
    // Gestion des erreurs de validation
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ message: "Erreur de validation", errors });
    }
    if (err.code === 11000) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }
    res.status(500).json({ message: err.message });
  }
};

// Supprimer une demande par ID
export const deleteDemande = async (req, res) => {
  try {
    const demande = await Demande.findByIdAndDelete(req.params.id);
    if (!demande) return res.status(404).json({ message: "Demande non trouvée" });
    res.json({ message: "Demande supprimée" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Mettre à jour le statut d'une demande
export const updateDemandeStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["en attente", "validée", "refusée"].includes(status)) {
      return res.status(400).json({ message: "Statut invalide" });
    }

    const demande = await Demande.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!demande) return res.status(404).json({ message: "Demande non trouvée" });

    res.json({ message: "Statut mis à jour", demande });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
