# 🏗️ ARCHITECTURE ET LIAISON BACKEND-FRONTEND

## 📊 Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────┐
│                      NAVIGATEUR                             │
│                   http://localhost:5173                     │
│                                                             │
│  ┌───────────────────────────────────────────────────┐    │
│  │         FRONTEND REACT (Vite)                     │    │
│  │                                                   │    │
│  │  App.jsx  →  useProducts Hook  →  API Service    │    │
│  │     ↓              ↓                    ↓         │    │
│  │  Components    State Mgmt          Axios HTTP    │    │
│  └───────────────────────────────────────────────────┘    │
│                          ↓                                  │
│                   HTTP Requests                             │
│              (GET, POST, PUT, DELETE)                      │
└─────────────────────────────────────────────────────────────┘
                          ↓
                   CORS Headers
                          ↓
┌─────────────────────────────────────────────────────────────┐
│              BACKEND NODE.JS/EXPRESS                        │
│                http://localhost:5000                        │
│                                                             │
│  ┌───────────────────────────────────────────────────┐    │
│  │                 API REST                          │    │
│  │                                                   │    │
│  │  Routes  →  Middleware  →  Controllers  →  Models │    │
│  │    ↓            ↓              ↓             ↓    │    │
│  │  /api/*    Validation      Logic        Mongoose │    │
│  └───────────────────────────────────────────────────┘    │
│                          ↓                                  │
│                   MongoDB Queries                           │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                   MONGODB DATABASE                          │
│              mongodb://localhost:27017                      │
│                                                             │
│              Collection: products                           │
│  ┌──────────────────────────────────────────────┐         │
│  │  { _id, name, description, price, inStock,   │         │
│  │    category, createdAt, updatedAt }          │         │
│  └──────────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔗 LIAISON BACKEND ↔ FRONTEND

### ✅ CONFIRMATION : Backend et Frontend sont PARFAITEMENT LIÉS

**Aucune donnée mockée !** Tout est connecté à MongoDB en temps réel.

---

## 📡 FLUX DE DONNÉES COMPLET

### Exemple : Création d'un produit

#### 1️⃣ **Frontend** - L'utilisateur remplit le formulaire

```javascript
// frontend/src/components/ProductForm.jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  await onSubmit({
    name: "Laptop Dell",
    description: "Ordinateur portable",
    price: 1200000,
    inStock: true,
    category: "Electronics"
  });
};
```

#### 2️⃣ **Hook personnalisé** - Gère la logique métier

```javascript
// frontend/src/hooks/useProducts.js
const createProduct = async (productData) => {
  const response = await productAPI.create(productData);
  setProducts([response.data.product, ...products]);  // ✅ Met à jour l'état
  toast.success('Produit créé avec succès');
};
```

#### 3️⃣ **Service API** - Envoie la requête HTTP

```javascript
// frontend/src/services/api.js
export const productAPI = {
  create: (data) => API.post('/products', data)
  // ⬇️ Envoie POST http://localhost:5000/api/products
};
```

#### 4️⃣ **Backend Route** - Reçoit la requête

```javascript
// backend/src/routes/products.js
router.route('/')
  .post(createProduct);  // ⬇️ Appelle le controller
```

#### 5️⃣ **Backend Controller** - Traite la logique

```javascript
// backend/src/controllers/productController.js
exports.createProduct = async (req, res, next) => {
  const product = await Product.create(req.body);  // ⬇️ Sauvegarde MongoDB
  res.status(201).json({
    success: true,
    product: product  // ⬆️ Renvoie le produit créé
  });
};
```

#### 6️⃣ **MongoDB** - Stocke les données

```javascript
// backend/src/models/Product.js
const Product = mongoose.model('Product', productSchema);
// ✅ Document sauvegardé dans MongoDB
// Collection: shop_api.products
```

#### 7️⃣ **Retour au Frontend** - Affichage instantané

```javascript
// frontend/src/App.jsx
<ProductCard product={product} />
// ✅ Le nouveau produit s'affiche immédiatement !
```

---

## 🔄 FLUX POUR CHAQUE OPÉRATION CRUD

### 📖 **READ** - Charger tous les produits

```
Frontend (useEffect)
  → productAPI.getAll()
  → GET /api/products
  → Backend Controller
  → Product.find()
  → MongoDB Query
  → Retour JSON {products: [...]}
  → Frontend setState(products)
  → Affichage dans ProductCard
```

### ➕ **CREATE** - Créer un produit

```
Frontend (ProductForm)
  → createProduct(data)
  → POST /api/products
  → Backend Controller
  → Product.create(data)
  → MongoDB Insert
  → Retour JSON {product: {...}}
  → Frontend add to products array
  → Toast success + Affichage
```

### ✏️ **UPDATE** - Modifier un produit

```
Frontend (EditForm)
  → updateProduct(id, data)
  → PUT /api/products/:id
  → Backend Controller
  → Product.findByIdAndUpdate(id, data)
  → MongoDB Update
  → Retour JSON {product: {...}}
  → Frontend update in products array
  → Toast success + Affichage
```

### 🗑️ **DELETE** - Supprimer un produit

```
Frontend (ProductCard)
  → window.confirm()
  → deleteProduct(id)
  → DELETE /api/products/:id
  → Backend Controller
  → Product.findByIdAndDelete(id)
  → MongoDB Delete
  → Retour JSON {success: true}
  → Frontend filter products array
  → Toast success + Disparition
```

---

## 🔐 CONFIGURATION DE LA LIAISON

### 1. **Frontend pointe vers Backend**

```javascript
// frontend/src/services/api.js
const API = axios.create({
  baseURL: 'http://localhost:5000/api',  // ✅ URL du backend
});
```

### 2. **Backend autorise Frontend (CORS)**

```javascript
// backend/src/server.js
app.use(cors({
  origin: 'http://localhost:5173',  // ✅ URL du frontend
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
```

### 3. **Proxy Vite (optionnel)**

```javascript
// frontend/vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:5000',  // ✅ Redirige /api vers backend
      changeOrigin: true,
    }
  }
}
```

---

## 📦 FORMAT DES DONNÉES ÉCHANGÉES

### **Frontend → Backend** (Request)

```javascript
// POST /api/products
{
  "name": "Laptop Dell XPS",
  "description": "Ordinateur portable haute performance",
  "price": 1200000,
  "inStock": true,
  "category": "Electronics"
}
```

### **Backend → Frontend** (Response)

```javascript
// 201 Created
{
  "success": true,
  "product": {
    "_id": "65abc123def456789",
    "name": "Laptop Dell XPS",
    "description": "Ordinateur portable haute performance",
    "price": 1200000,
    "inStock": true,
    "category": "Electronics",
    "createdAt": "2024-01-20T10:30:00.000Z",
    "updatedAt": "2024-01-20T10:30:00.000Z",
    "__v": 0
  }
}
```

---

## ✅ PREUVES DE LA LIAISON RÉELLE

### 1. **Pas de données mockées dans le code**
- ❌ Aucun tableau de produits hardcodé
- ✅ Toutes les données viennent de `productAPI.getAll()`

### 2. **Hook useEffect charge les données au démarrage**
```javascript
// frontend/src/hooks/useProducts.js
useEffect(() => {
  fetchProducts();  // ✅ Charge depuis API au mount
}, []);
```

### 3. **Gestion d'état synchronisée**
```javascript
// Après création, le state est mis à jour
setProducts([response.data.product, ...products]);

// Après suppression, le state est filtré
setProducts(products.filter(p => p._id !== id));
```

### 4. **MongoDB comme source de vérité**
- Les données persistent après redémarrage
- Les opérations CRUD modifient vraiment la DB
- Timestamps automatiques (createdAt, updatedAt)

---

## 🧪 COMMENT VÉRIFIER LA LIAISON

### Test 1 : Backend seul
```bash
# Terminal 1
cd backend
npm run dev

# Navigateur
curl http://localhost:5000/api/products
# ou ouvrir dans le navigateur
```

### Test 2 : Ajouter un produit via API directe
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","description":"Description test","price":1000,"inStock":true}'
```

### Test 3 : Frontend se connecte au Backend
```bash
# Terminal 2
cd frontend
npm run dev

# Ouvrir http://localhost:5173
# F12 → Network → Voir les requêtes vers localhost:5000
```

### Test 4 : Vérifier MongoDB
```bash
# Terminal 3
mongosh
use shop_api
db.products.find()
# ✅ Voir les produits créés depuis le frontend
```

---

## 🚀 AVANTAGES DE CETTE ARCHITECTURE

✅ **Séparation des préoccupations**
- Frontend : Interface utilisateur
- Backend : Logique métier
- Database : Persistance des données

✅ **Évolutivité**
- Backend peut servir plusieurs clients (web, mobile, etc.)
- Frontend peut être redéployé indépendamment

✅ **Maintenabilité**
- Code organisé et modulaire
- Tests possibles à chaque niveau

✅ **Temps réel**
- Données toujours synchronisées avec MongoDB
- Pas de cache statique

---

## 📝 RÉSUMÉ

| Aspect | Statut | Détails |
|--------|--------|---------|
| **Liaison** | ✅ Parfaite | Frontend → Backend → MongoDB |
| **Données mockées** | ❌ Non | Tout vient de MongoDB |
| **CRUD complet** | ✅ Oui | Create, Read, Update, Delete |
| **Synchronisation** | ✅ Temps réel | State React + MongoDB |
| **CORS configuré** | ✅ Oui | Frontend autorisé |
| **Gestion d'erreurs** | ✅ Oui | Toasts + try/catch |

---

**✅ Conclusion : Backend et Frontend sont parfaitement liés via API REST avec MongoDB comme source de données réelle.**
