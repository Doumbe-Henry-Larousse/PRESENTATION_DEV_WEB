# Backend - Shop API

API REST Node.js/Express pour la gestion de produits d'une boutique en ligne.

## Technologies

- Node.js
- Express.js
- MongoDB + Mongoose
- CORS
- dotenv

## Installation

```bash
npm install
```

## Configuration

Créer un fichier `.env` :

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/shop_api
CORS_ORIGIN=http://localhost:5173
```

## Démarrage

```bash
# Développement (avec nodemon)
npm run dev

# Production
npm start
```

## API Endpoints

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/products` | Liste tous les produits |
| GET | `/api/products/:id` | Récupère un produit |
| POST | `/api/products` | Crée un produit |
| PUT | `/api/products/:id` | Modifie un produit |
| DELETE | `/api/products/:id` | Supprime un produit |

## Structure

```
backend/
├── src/
│   ├── config/           # Configuration (database)
│   ├── controllers/      # Logique métier
│   ├── middleware/       # Middleware Express
│   ├── models/           # Modèles Mongoose
│   ├── routes/           # Routes API
│   └── server.js         # Point d'entrée
├── .env                  # Variables d'environnement
├── .gitignore
└── package.json
```

## Modèle Product

```javascript
{
  name: String (requis, min 3 chars),
  description: String (requis, min 10 chars),
  price: Number (requis, >= 0),
  inStock: Boolean (requis, défaut: true),
  category: String (enum: Electronics, Clothing, Food, Books, Other),
  imageUrl: String (optionnel),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```
