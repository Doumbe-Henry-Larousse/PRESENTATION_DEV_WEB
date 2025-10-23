# 🔀 GUIDE GIT - WORKFLOW BRANCHES

## 📊 ARCHITECTURE ACTUELLE

```
Repository: ArthurEffa/examen_technique_developpement_web
URL: git@github.com:ArthurEffa/examen_technique_developpement_web.git

Branches:
  ✅ main      → Code complet (backend + frontend intégrés)
  ✅ backend   → Développement backend seul
  ✅ frontend  → Développement frontend seul
```

---

## 🛡️ VÉRIFICATIONS DE SÉCURITÉ

### ✅ Fichiers protégés (ne seront PAS pushés)
- ✅ `backend/.env` (ignoré par `.gitignore`)
- ✅ `node_modules/` (ignoré)
- ✅ Fichiers de build (`dist/`, `build/`)

### ⚠️ ATTENTION : Fichiers à nettoyer AVANT le push

**Fichier problématique à la racine :**
```bash
server.js (ligne 14 contient "kk" - code invalide)
```

**Action recommandée :** Supprimer ce fichier (le vrai est dans `backend/src/server.js`)

---

## 🚀 WORKFLOW RECOMMANDÉ

### Option 1️⃣ : Mono-repo avec branches séparées

#### Structure :
```
main/
  ├── backend/
  ├── frontend/
  └── docs/
```

#### Commandes :

**1. Nettoyer les fichiers obsolètes**
```bash
# Supprimer le server.js de la racine (obsolète)
git rm server.js

# Supprimer le package.json de la racine (si non utilisé)
git rm package.json

# Confirmer ce qui sera supprimé
git status
```

**2. Committer sur la branche MAIN (code complet)**
```bash
# Vérifier qu'on est sur main
git branch

# Ajouter tous les nouveaux fichiers
git add backend/
git add frontend/
git add README.md INSTALLATION.md ARCHITECTURE.md QUICK_START.md

# Vérifier ce qui sera committé
git status

# Committer
git commit -m "feat: Add complete fullstack architecture

- Backend: Express + MongoDB avec structure MVC
- Frontend: React + Vite avec hooks personnalisés
- Documentation: Installation et architecture
- Fix: Remove obsolete root files"

# Pusher vers GitHub
git push origin main
```

**3. Créer/Mettre à jour la branche BACKEND**
```bash
# Créer/switch vers branche backend
git checkout -b backend  # Si elle n'existe pas localement
# OU
git checkout backend     # Si elle existe déjà

# Merger les changements de main
git merge main

# OU ne garder QUE le backend
git rm -r frontend/
git commit -m "chore: Backend only branch"

# Pusher
git push origin backend
```

**4. Créer/Mettre à jour la branche FRONTEND**
```bash
# Switch vers branche frontend
git checkout -b frontend
# OU
git checkout frontend

# Merger les changements de main
git merge main

# OU ne garder QUE le frontend
git rm -r backend/
git commit -m "chore: Frontend only branch"

# Pusher
git push origin frontend
```

---

### Option 2️⃣ : Branches indépendantes (recommandé)

#### Workflow développement :

**Développer sur BACKEND :**
```bash
# 1. Switch vers backend
git checkout backend

# 2. Développer...
# Modifier backend/src/...

# 3. Committer
git add backend/
git commit -m "feat(backend): Add new API endpoint"

# 4. Pusher
git push origin backend
```

**Développer sur FRONTEND :**
```bash
# 1. Switch vers frontend
git checkout frontend

# 2. Développer...
# Modifier frontend/src/...

# 3. Committer
git add frontend/
git commit -m "feat(frontend): Add new component"

# 4. Pusher
git push origin frontend
```

**Intégrer dans MAIN :**
```bash
# 1. Switch vers main
git checkout main

# 2. Merger backend
git merge backend

# 3. Merger frontend
git merge frontend

# 4. Résoudre les conflits si nécessaire
# 5. Committer
git commit -m "chore: Merge backend and frontend changes"

# 6. Pusher
git push origin main
```

---

## 📋 CHECKLIST AVANT CHAQUE PUSH

### ✅ Sécurité
```bash
# 1. Vérifier qu'aucun .env n'est tracké
git ls-files | grep .env
# Résultat attendu : Rien (ou seulement .env.example)

# 2. Vérifier .gitignore
cat .gitignore | grep .env
# Doit contenir : .env

# 3. Vérifier les fichiers modifiés
git status

# 4. Vérifier le contenu avant commit
git diff
```

### ✅ Qualité
```bash
# 1. Tester le backend
cd backend
npm run dev
# Doit démarrer sans erreur

# 2. Tester le frontend
cd frontend
npm run dev
# Doit démarrer sans erreur

# 3. Vérifier la connexion backend-frontend
# Ouvrir http://localhost:5173
# Tester création/modification/suppression de produit
```

---

## 🔐 COMMANDES DE SÉCURITÉ

### Supprimer un fichier déjà committé (si secret exposé)
```bash
# Si tu as accidentellement committé .env
git rm --cached backend/.env
git commit -m "chore: Remove .env from tracking"
git push origin main

# Puis ajouter à .gitignore si pas déjà fait
echo "backend/.env" >> .gitignore
```

### Vérifier l'historique Git pour secrets
```bash
# Chercher .env dans l'historique
git log --all --full-history --source -- **/.env

# Si trouvé, il faut purger l'historique (avancé)
# Utiliser git filter-branch ou BFG Repo-Cleaner
```

---

## 🎯 COMMANDES RAPIDES

### Push sécurisé sur MAIN
```bash
# Nettoyer
git rm server.js package.json

# Ajouter les bons fichiers
git add backend/ frontend/ README.md *.md

# Vérifier
git status

# Committer
git commit -m "feat: Complete fullstack architecture"

# Pusher
git push origin main
```

### Synchroniser toutes les branches
```bash
# Main
git checkout main
git pull origin main
git push origin main

# Backend
git checkout backend
git merge main  # OU développer indépendamment
git push origin backend

# Frontend
git checkout frontend
git merge main  # OU développer indépendamment
git push origin frontend
```

---

## ⚠️ ERREURS COURANTES

### Erreur : "Permission denied (publickey)"
**Solution :** Configurer SSH ou utiliser HTTPS
```bash
# Vérifier l'URL remote
git remote -v

# Si SSH et erreur, changer pour HTTPS
git remote set-url origin https://github.com/ArthurEffa/examen_technique_developpement_web.git
```

### Erreur : "rejected - non-fast-forward"
**Solution :** Puller avant pusher
```bash
git pull origin main --rebase
git push origin main
```

### Erreur : ".env is tracked by Git"
**Solution :** Retirer du tracking
```bash
git rm --cached backend/.env
git commit -m "chore: Remove .env"
```

---

## 📝 CONVENTIONS DE COMMIT

Utiliser les préfixes :
- `feat:` - Nouvelle fonctionnalité
- `fix:` - Correction de bug
- `chore:` - Maintenance (pas de code)
- `docs:` - Documentation
- `refactor:` - Refactoring
- `test:` - Tests

**Exemples :**
```bash
git commit -m "feat(backend): Add product filtering by category"
git commit -m "fix(frontend): Fix product creation form validation"
git commit -m "chore: Update dependencies"
git commit -m "docs: Add installation guide"
```

---

## 🎯 RÉSUMÉ - PREMIÈRE FOIS

**Commandes à exécuter MAINTENANT :**

```bash
# 1. Nettoyer
git rm server.js
git rm package.json

# 2. Vérifier la sécurité
git status
# S'assurer qu'aucun .env n'apparaît

# 3. Ajouter tout le code
git add backend/ frontend/ *.md

# 4. Committer
git commit -m "feat: Complete fullstack shop application

- Backend: Express + MongoDB with MVC architecture
- Frontend: React + Vite with custom hooks
- Documentation: Full installation and architecture guides
- Security: .gitignore properly configured"

# 5. Pusher sur main
git push origin main

# 6. Mettre à jour les autres branches
git checkout backend
git merge main
git push origin backend

git checkout frontend
git merge main
git push origin frontend

# 7. Retourner sur main
git checkout main
```

---

✅ **Prêt à pusher en toute sécurité !**
