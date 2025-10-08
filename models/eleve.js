// models/eleve.js
import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

// Définition du modèle Élève
const Eleve = sequelize.define(
  "Eleve",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nom: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    prenom: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
  },
  {
    tableName: "eleves", // Nom de la table en base de données
    timestamps: true, // Ajoute automatiquement createdAt et updatedAt
  }
);

export default Eleve;
