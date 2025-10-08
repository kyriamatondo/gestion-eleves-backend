// routes/eleveRoutes.js
import express from "express";
import {
  createEleve,
  getAllEleves,
  getEleveById,
  updateEleve,
  deleteEleve,
} from "../controllers/eleveController.js";

const router = express.Router();

// Routes CRUD complètes
router.post("/eleves", createEleve); // CREATE - Créer un élève
router.get("/eleves", getAllEleves); // READ - Récupérer tous les élèves
router.get("/eleves/:id", getEleveById); // READ - Récupérer un élève par ID
router.put("/eleves/:id", updateEleve); // UPDATE - Modifier un élève
router.delete("/eleves/:id", deleteEleve); // DELETE - Supprimer un élève

export default router;
