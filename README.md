# Gestion Élèves - Backend

API backend pour un système de gestion des élèves développé avec Express.js, MySQL et Sequelize.

## 🚀 Fonctionnalités

- CRUD complet pour les élèves
- API RESTful
- Base de données MySQL avec Sequelize ORM
- Architecture modulaire

## 📋 Prérequis

- Node.js (v14 ou supérieur)
- MySQL
- npm ou yarn

## 🛠️ Installation

1. Cloner le projet :

```bash
git clone https://github.com/ton-username/gestion-eleves-backend.git
cd gestion-eleves-backend
```

Installer les dépendances :

npm install

# Copier le fichier .env.example et créer un fichier .env

Modifier le fichier .env avec tes paramètres :

env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=ton_mot_de_passe_mysql
DB_NAME=gestion_eleves
PORT=5000
NODE_ENV=development
Créer la base de données MySQL :

sql
CREATE DATABASE gestion_eleves;
Démarrer l'application :
