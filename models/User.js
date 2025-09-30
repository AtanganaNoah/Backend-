import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  dateNaissance: { type: Date, required: true },
  email: { type: String, required: true, unique: true },
  motDePasse: { type: String, required: true },
  statut: { type: String, default: "membre" }
});

export default mongoose.model("User", userSchema);
