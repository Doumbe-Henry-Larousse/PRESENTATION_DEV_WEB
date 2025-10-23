# 📦 GUIDE D'INSTALLATION COMPLET

Ce guide vous aidera à installer et démarrer le projet Shop Fullstack sur votre machine.

---

## 🔧 PRÉREQUIS SYSTÈME

Avant de commencer, vous devez installer :

### 1. **Node.js** (version 14 ou supérieure)
- Télécharger depuis : https://nodejs.org/
- Version recommandée : LTS (Long Term Support)
- Vérifier l'installation :
  ```bash
  node --version
  npm --version
  ```

### 2. **MongoDB** (base de données)
- **Option A - Installation locale** :
  - Windows : https://www.mongodb.com/try/download/community
  - Installer MongoDB Community Server
  - Le service MongoDB devrait démarrer automatiquement

- **Option B - MongoDB Atlas (Cloud - Gratuit)** :
  - Créer un compte sur : https://www.mongodb.com/cloud/atlas
  - Créer un cluster gratuit
  - Récupérer l'URL de connexion

- Vérifier MongoDB (si installation locale) :
  ```bash
  mongod --version
  ```

### 3. **Git** (pour cloner le projet)
- Télécharger depuis : https://git-scm.com/
- Vérifier l'installation :
  ```bash
  git --version
  ```

---

## 📥 INSTALLATION DU PROJET

### Étape 1 : Cloner/Télécharger le projet

Si vous ne l'avez pas déjà, le projet est dans :
```
C:\Users\SUPRA STORES\Downloads\examen_technique_developpement_web
```

### Étape 2 : Ouvrir un terminal

- **Windows** : Ouvrir PowerShell ou CMD dans le dossier du projet
- **Raccourci** : Shift + Clic droit dans le dossier → "Ouvrir PowerShell ici"

---

## 🔨 INSTALLATION DU BACKEND

### 1. Naviguer vers le dossier backend
```bash
cd backend
```

### 2. Installer toutes les dépendances Node.js
```bash
npm install
```

**Cela installera automatiquement :**
- express (serveur web)
- mongoose (connexion MongoDB)
- cors (gestion des requêtes cross-origin)
- dotenv (variables d'environnement)
- nodemon (rechargement automatique en développement)

### 3. Configurer les variables d'environnement

Le fichier `.env` existe déjà dans `backend/` avec :
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/shop_api
CORS_ORIGIN=http://localhost:5173
```

**Si vous utilisez MongoDB Atlas** :
- Remplacer `MONGO_URI` par votre URL Atlas :
  ```env
  MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/shop_api
  ```

### 4. Vérifier l'installation
```bash
npm run dev
```

**Résultat attendu :**
```
✅ MongoDB connecté: localhost
🚀 Serveur démarré sur http://localhost:5000
📚 Routes disponibles:
  GET    /api/products
  GET    /api/products/:id
  POST   /api/products
  PUT    /api/products/:id
  DELETE /api/products/:id
```

**⚠️ Si erreur "Cannot connect to MongoDB"** :
- Vérifier que MongoDB est démarré (service Windows)
- Ou utiliser MongoDB Atlas (voir prérequis)

---

## 🎨 INSTALLATION DU FRONTEND

### 1. Ouvrir un NOUVEAU terminal (laisser le backend tourner)

### 2. Naviguer vers le dossier frontend
```bash
cd frontend
```

### 3. Installer toutes les dépendances React
```bash
npm install
```

**Cela installera automatiquement :**
- react & react-dom (framework UI)
- vite (build tool)
- axios (requêtes HTTP)
- react-hot-toast (notifications)
- eslint (qualité du code)

### 4. Créer le fichier .env (OPTIONNEL)

Par défaut, le frontend pointe déjà vers `http://localhost:5000/api`

Si besoin de modifier, créer `frontend/.env` :
```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Démarrer le serveur de développement
```bash
npm run dev
```

**Résultat attendu :**
```
  VITE v5.0.8  ready in 350 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

---

## 🚀 DÉMARRAGE COMPLET

### Résumé des commandes

**Terminal 1 - Backend :**
```bash
cd backend
npm install          # Première fois seulement
npm run dev          # Démarrer le backend
```

**Terminal 2 - Frontend :**
```bash
cd frontend
npm install          # Première fois seulement
npm run dev          # Démarrer le frontend
```

### Accéder à l'application

1. **Frontend (Interface)** : http://localhost:5173
2. **Backend (API)** : http://localhost:5000
3. **API Products** : http://localhost:5000/api/products

---

## 📊 VÉRIFIER QUE TOUT FONCTIONNE

### Test 1 : Backend seul
Ouvrir dans le navigateur : http://localhost:5000
```json
{
  "message": "Shop API",
  "version": "1.0.0",
  "endpoints": {
    "products": "/api/products"
  }
}
```

### Test 2 : API Products
Ouvrir : http://localhost:5000/api/products
```json
{
  "success": true,
  "count": 0,
  "products": []
}
```

### Test 3 : Frontend
Ouvrir : http://localhost:5173
- Vous devriez voir l'interface "🛍️ Boutique en ligne"
- Statistiques à 0
- Formulaire d'ajout de produit

### Test 4 : Ajouter un produit
1. Remplir le formulaire dans le frontend
2. Cliquer "Ajouter le produit"
3. ✅ Notification de succès
4. Le produit apparaît dans la liste

---

## ❌ RÉSOLUTION DES PROBLÈMES

### Problème : "npm command not found"
**Solution :** Node.js n'est pas installé
- Installer Node.js depuis https://nodejs.org/

### Problème : "Cannot connect to MongoDB"
**Solution :**
- Vérifier que MongoDB est démarré :
  - Windows : Services → MongoDB Server → Démarrer
- OU utiliser MongoDB Atlas (cloud)

### Problème : "Port 5000 is already in use"
**Solution :**
- Changer le port dans `backend/.env` :
  ```env
  PORT=3000
  ```
- Relancer le backend

### Problème : "ECONNREFUSED localhost:5000"
**Solution :**
- Le backend n'est pas démarré
- Démarrer le backend dans un terminal séparé

### Problème : Frontend affiche "Erreur de chargement"
**Solution :**
1. Vérifier que le backend tourne sur port 5000
2. Ouvrir la console navigateur (F12)
3. Vérifier les erreurs réseau

---

## 🛠️ COMMANDES UTILES

### Backend
```bash
npm start           # Mode production
npm run dev         # Mode développement (avec nodemon)
```

### Frontend
```bash
npm run dev         # Serveur de développement
npm run build       # Build pour production
npm run preview     # Prévisualiser le build
npm run lint        # Vérifier le code
```

---

## 📦 LISTE DES DÉPENDANCES INSTALLÉES

### Backend (backend/package.json)
```json
{
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "express": "^4.18.2",
    "mongoose": "^7.5.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### Frontend (frontend/package.json)
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.0",
    "react-hot-toast": "^2.4.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "eslint": "^8.55.0",
    "vite": "^5.0.8"
  }
}
```

---

## 🎯 PROCHAINES ÉTAPES

Une fois l'installation réussie :
1. ✅ Tester la création de produits
2. ✅ Tester la modification de produits
3. ✅ Tester la suppression de produits
4. 📖 Lire la documentation technique dans README.md
5. 🚀 Commencer à développer vos fonctionnalités

---

## 💡 CONSEILS

- **Toujours démarrer le backend AVANT le frontend**
- **Utiliser 2 terminaux séparés** (1 pour backend, 1 pour frontend)
- **Ne pas fermer les terminaux** pendant le développement
- **Ctrl+C** pour arrêter un serveur dans le terminal

---

## 📞 BESOIN D'AIDE ?

Si vous rencontrez des problèmes :
1. Lire la section "Résolution des problèmes" ci-dessus
2. Vérifier les logs dans le terminal
3. Vérifier la console du navigateur (F12)
4. Vérifier que MongoDB est bien démarré

---

**✅ Bon développement !**
