# Azure Local Storage

Projet final Cloud Computing - ENSA Tanger
Réalisé par : Jebbari Ghita

## Objectif
Créer une plateforme de stockage Cloud 100 % locale
sans compte Azure.

## Technologies
- Azure Functions Core Tools v4
- Node.js
- Azurite
- HTML, CSS, JavaScript
- Docker et Docker Compose
- Ubuntu WSL2

## Fonctionnalités
- Création de conteneurs
- Upload de fichiers
- Liste des fichiers
- Téléchargement
- Suppression
- Partage SAS temporaire de 15 minutes
- Persistance des fichiers

## Installation
Installer Docker Desktop et Docker Compose.

Dans le dossier du projet, lancer :
docker compose up -d --build

## Interface Web
http://localhost:7071/api/web

## Architecture
Navigateur -> Azure Functions -> Azurite

## API REST
POST /api/container
POST /api/upload
GET /api/list
GET /api/download
DELETE /api/delete
GET /api/sas
GET /api/web

## Arrêt
docker compose down

## Captures
Les preuves de réalisation sont disponibles
dans le dossier screenshots/.

## Limites
Plateforme pédagogique locale sans authentification.
Ne pas exposer sur Internet.
