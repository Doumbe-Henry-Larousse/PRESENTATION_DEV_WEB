# Shop Frontend - Interface d'administration

Interface web moderne en React pour gérer les produits de la boutique.

## Technologies

- React 18
- Vite (bundler ultra-rapide)
- Axios (requêtes HTTP)
- React Hot Toast (notifications)

## Fonctionnalités

- 📊 Dashboard avec statistiques en temps réel
- ➕ Ajout de produits avec formulaire de validation
- ✏️ Modification de produits existants
- 🗑️ Suppression de produits avec confirmation
- 🔄 Actualisation automatique des données
- 📱 Design responsive
- 🎨 Interface moderne avec gradients

## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Créer un fichier `.env` à la racine du dossier frontend :
```env
VITE_API_URL=http://localhost:5000/api
```

3. Lancer le serveur de développement :
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## Scripts disponibles

- `npm run dev` : Lance le serveur de développement Vite
- `npm run build` : Crée une version optimisée pour la production
- `npm run preview` : Prévisualise la version de production
- `npm run lint` : Vérifie le code avec ESLint

## Structure du projet

```
frontend/
├── src/
│   ├── components/      # Composants React réutilisables
│   │   ├── ProductCard.jsx
│   │   ├── ProductForm.jsx
│   │   ├── EditForm.jsx
│   │   └── Statistics.jsx
│   ├── services/        # Services API
│   │   └── api.js
│   ├── hooks/           # Hooks personnalisés
│   │   └── useProducts.js
│   ├── App.jsx          # Composant principal
│   ├── main.jsx         # Point d'entrée
│   └── index.css        # Styles globaux
├── public/              # Fichiers statiques
├── index.html
├── vite.config.js
└── package.json
```

## Composants

### App.jsx
Composant principal qui orchestre l'application.

### Statistics.jsx
Affiche les statistiques :
- Nombre total de produits
- Produits en stock
- Produits en rupture
- Prix moyen

### ProductForm.jsx
Formulaire pour ajouter de nouveaux produits avec validation.

### EditForm.jsx
Formulaire pour modifier un produit existant.

### ProductCard.jsx
Carte d'affichage d'un produit avec boutons d'action.

## Hooks personnalisés

### useProducts
Hook qui gère toute la logique des produits :
- Chargement des produits
- Création
- Modification
- Suppression
- Gestion des erreurs

## Service API

Le service API centralise toutes les requêtes HTTP vers le backend :

```javascript
import { productAPI } from './services/api';

// Récupérer tous les produits
const products = await productAPI.getAll();

// Créer un produit
const newProduct = await productAPI.create(data);

// Modifier un produit
const updated = await productAPI.update(id, data);

// Supprimer un produit
await productAPI.delete(id);
```

## Configuration Vite

Le fichier `vite.config.js` configure :
- Le plugin React
- Le proxy pour rediriger les requêtes `/api` vers le backend
- Le port du serveur de développement (5173)

## Build pour la production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

Pour tester la version de production localement :
```bash
npm run preview
```

## Déploiement

Le frontend peut être déployé sur :
- Vercel
- Netlify
- GitHub Pages
- Render

Assurez-vous de configurer la variable d'environnement `VITE_API_URL` avec l'URL de votre API en production.

## Auteur

Votre nom
