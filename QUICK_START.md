# ⚡ DÉMARRAGE RAPIDE

## Installation en 3 étapes

### 1️⃣ Installer les dépendances

**Terminal 1 - Backend :**
```bash
cd backend
npm install
```

**Terminal 2 - Frontend :**
```bash
cd frontend
npm install
```

### 2️⃣ Vérifier MongoDB

**Option A - Local :**
- MongoDB doit être installé et démarré
- Service Windows : `MongoDB Server`

**Option B - Cloud :**
- Modifier `backend/.env` avec votre URL MongoDB Atlas

### 3️⃣ Démarrer les serveurs

**Terminal 1 :**
```bash
cd backend
npm run dev
```
✅ Backend → http://localhost:5000

**Terminal 2 :**
```bash
cd frontend
npm run dev
```
✅ Frontend → http://localhost:5173

---

## 🎯 Tester l'application

1. Ouvrir http://localhost:5173
2. Remplir le formulaire de création de produit
3. Cliquer "Ajouter le produit"
4. ✅ Le produit apparaît dans la liste !

---

## ⚠️ Problèmes courants

| Problème | Solution |
|----------|----------|
| Backend ne démarre pas | Vérifier que MongoDB est démarré |
| Frontend erreur réseau | Vérifier que backend tourne sur port 5000 |
| Port déjà utilisé | Changer PORT dans backend/.env |

---

📖 **Guide complet** : Voir [INSTALLATION.md](./INSTALLATION.md)
