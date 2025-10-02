import mongoose from "mongoose";

const demandeSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  motDePasse: { type: String, required: true }, // ✅ AJOUT DU CHAMP PASSWORD HASHÉ
  statut: { type: String },
  profession: { type: String },
  salaire: { type: String },
  lieuTravail: { type: String },
  telLieu: { type: String },
  telMembre: { type: String },
  status: { type: String, default: "en attente" }, // en attente | validée | refusée
});

export default mongoose.model("Demande", demandeSchema);
