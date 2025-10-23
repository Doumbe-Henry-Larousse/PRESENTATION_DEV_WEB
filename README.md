# 🛍️ Shop Fullstack - Boutique en ligne

Application fullstack moderne de gestion de boutique en ligne avec React et Node.js.

## 📋 Vue d'ensemble

Projet d'examen technique composé de :
- **Backend** : API REST en Node.js + Express + MongoDB
- **Frontend** : Interface React moderne avec Vite

## 🚀 Technologies

### Backend
- Node.js
- Express.js
- MongoDB avec Mongoose
- CORS
- dotenv

### Frontend
- React 18
- Vite
- Axios
- React Hot Toast

## 📁 Structure du projet

```
shop-fullstack/
├── backend/              # API REST Node.js
│   ├── src/
│   │   ├── models/      # Modèles MongoDB
│   │   ├── routes/      # Routes Express
│   │   ├── controllers/ # Logique métier
│   │   ├── middleware/  # Middlewares
│   │   ├── config/      # Configuration
│   │   └── server.js    # Point d'entrée
│   ├── .env
│   └── package.json
│
├── frontend/            # Application React
│   ├── src/
│   │   ├── components/ # Composants React
│   │   ├── services/   # Services API
│   │   ├── hooks/      # Hooks personnalisés
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🔧 Installation

### Prérequis

- Node.js (>= 14.0.0)
- MongoDB (installé et en cours d'exécution)
- npm ou yarn

### Backend

```bash
# Aller dans le dossier backend
cd backend

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env

# Modifier les variables dans .env si nécessaire

# Lancer le serveur
npm run dev
```

Le backend sera accessible sur `http://localhost:5000`

### Frontend

```bash
# Aller dans le dossier frontend
cd frontend

# Installer les dépendances
npm install

# Créer un fichier .env (optionnel)
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Lancer le serveur de développement
npm run dev
```

Le frontend sera accessible sur `http://localhost:5173`

## 🎯 Fonctionnalités

### Gestion des produits
- ✅ Créer un produit
- ✅ Lire tous les produits
- ✅ Lire un produit par ID
- ✅ Modifier un produit
- ✅ Supprimer un produit

### Interface utilisateur
- 📊 Dashboard avec statistiques
- 📦 Affichage en grille des produits
- ➕ Formulaire d'ajout
- ✏️ Formulaire de modification
- 🔔 Notifications toast
- 📱 Design responsive

### Filtres (Backend)
- Filtrer par catégorie
- Filtrer par disponibilité
- Filtrer par plage de prix

## 📡 API Endpoints

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/products` | Liste tous les produits |
| GET | `/api/products/:id` | Récupère un produit |
| POST | `/api/products` | Crée un produit |
| PUT | `/api/products/:id` | Modifie un produit |
| DELETE | `/api/products/:id` | Supprime un produit |

### Exemple de produit

```json
{
  "name": "Laptop Dell XPS",
  "description": "Ordinateur portable haute performance avec processeur Intel i7",
  "price": 1200000,
  "inStock": true,
  "category": "Electronics"
}
```

## 🧪 Tests

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd frontend
npm test
```

## 📦 Build pour la production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

Les fichiers de production seront dans `frontend/dist/`

## 🌐 Déploiement

### Backend
Peut être déployé sur :
- Render
- Railway
- Heroku
- DigitalOcean

### Frontend
Peut être déployé sur :
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## 🔐 Variables d'environnement

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/shop_api
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🛠️ Scripts disponibles

### Backend
- `npm start` : Démarre le serveur en production
- `npm run dev` : Démarre le serveur en développement

### Frontend
- `npm run dev` : Serveur de développement
- `npm run build` : Build de production
- `npm run preview` : Prévisualise la production
- `npm run lint` : Vérifie le code

## 📝 Notes importantes

1. Assurez-vous que MongoDB est en cours d'exécution avant de lancer le backend
2. Le backend doit être lancé avant le frontend pour que l'API soit accessible
3. Les ports par défaut sont 5000 (backend) et 5173 (frontend)

## 🚧 Améliorations futures

- [ ] Authentification JWT
- [ ] Upload d'images de produits
- [ ] Pagination
- [ ] Recherche full-text
- [ ] Tests unitaires et d'intégration
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 👤 Auteur

Votre nom

## 📄 Licence

MIT
