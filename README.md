# SnippetVault

Plateforme de partage de snippets de code avec Node.js, React et MongoDB.

## Fonctionnalités

- 🔐 Authentification JWT
- 📝 Création de snippets avec Monaco Editor (VS Code)
- ❤️ Likes et commentaires
- 🔍 Recherche multicritère
- 🌐 Multilingue (EN, FR, ES, DE)
- 🎨 Design professionnel dark theme

## Prérequis

- Node.js 18+
- MongoDB

## Installation

```bash
# Backend
cd server
npm install

# Frontend
cd client
npm install
```

## Configuration

Copiez `.env.example` vers `.env` et configurez les variables:

```bash
cp server/.env.example server/.env
```

## Lancement

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:3000

## Build Production

```bash
cd client
npm run build
```
