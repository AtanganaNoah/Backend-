import express from "express";
import bcrypt from "bcrypt"; 
import User from "../models/User.js";

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const users = await User.find().select("-motDePasse"); 
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { nom, prenom, dateNaissance, email, motDePasse, statut } = req.body;

    if (!nom || !prenom || !dateNaissance || !email || !motDePasse) {
      return res.status(400).json({ message: "Tous les champs sont requis" });
    }

   
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Cet email est déjà utilisé" });
    }

    const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS, 10) || 10;
    const hashed = await bcrypt.hash(motDePasse, SALT_ROUNDS);

    const newUser = new User({
      nom,
      prenom,
      dateNaissance,
      email,
      motDePasse: hashed,
      statut,
    });

    await newUser.save();

    
    const userToReturn = newUser.toObject();
    delete userToReturn.motDePasse;

    res.status(201).json({ message: "Utilisateur créé avec succès", user: userToReturn });
  } catch (error) {
    console.error("Erreur POST /api/users :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    if (!email || !motDePasse) return res.status(400).json({ message: "Email et mot de passe requis" });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Email ou mot de passe incorrect" });

   
    const match = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!match) return res.status(401).json({ message: "Email ou mot de passe incorrect" });

    
    const userToReturn = user.toObject();
    delete userToReturn.motDePasse;

    res.json({ message: "Connexion réussie", user: userToReturn });
  } catch (error) {
    console.error("Erreur POST /api/users/login :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Utilisateur introuvable" });
    res.json({ message: "Utilisateur supprimé" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;
