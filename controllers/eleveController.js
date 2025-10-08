// controllers/eleveController.js
import Eleve from "../models/eleve.js";

// Créer un élève
export const createEleve = async (req, res) => {
  try {
    const { nom, prenom, email } = req.body;

    const nouvelEleve = await Eleve.create({
      nom,
      prenom,
      email,
    });

    res.status(201).json({
      success: true,
      message: "Élève créé avec succès",
      data: nouvelEleve,
    });
  } catch (error) {
    console.error("Erreur création élève:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la création de l'élève",
    });
  }
};

// Récupérer tous les élèves
export const getAllEleves = async (req, res) => {
  try {
    const eleves = await Eleve.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      count: eleves.length,
      data: eleves,
    });
  } catch (error) {
    console.error("Erreur récupération élèves:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération des élèves",
    });
  }
};

// Récupérer un élève par son ID
export const getEleveById = async (req, res) => {
  try {
    const { id } = req.params;
    const eleve = await Eleve.findByPk(id);

    if (!eleve) {
      return res.status(404).json({
        success: false,
        message: "Élève non trouvé",
      });
    }

    res.status(200).json({
      success: true,
      data: eleve,
    });
  } catch (error) {
    console.error("Erreur récupération élève:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la récupération de l'élève",
    });
  }
};

// Modifier un élève
export const updateEleve = async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, prenom, email } = req.body;

    const eleve = await Eleve.findByPk(id);

    if (!eleve) {
      return res.status(404).json({
        success: false,
        message: "Élève non trouvé",
      });
    }

    // Mise à jour de l'élève
    await eleve.update({
      nom,
      prenom,
      email,
    });

    res.status(200).json({
      success: true,
      message: "Élève mis à jour avec succès",
      data: eleve,
    });
  } catch (error) {
    console.error("Erreur mise à jour élève:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la mise à jour de l'élève",
    });
  }
};

// Supprimer un élève
export const deleteEleve = async (req, res) => {
  try {
    const { id } = req.params;
    const eleve = await Eleve.findByPk(id);

    if (!eleve) {
      return res.status(404).json({
        success: false,
        message: "Élève non trouvé",
      });
    }

    await eleve.destroy();

    res.status(200).json({
      success: true,
      message: "Élève supprimé avec succès",
    });
  } catch (error) {
    console.error("Erreur suppression élève:", error);
    res.status(500).json({
      success: false,
      message: "Erreur lors de la suppression de l'élève",
    });
  }
};
