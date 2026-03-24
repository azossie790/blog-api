# Blog API — INF222 TAF1

API backend Node.js/Express pour gérer un blog simple avec SQLite.

## Installation

```bash
# 1. Cloner le projet
git clone <lien-github>
cd blog-api

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur
npm start
```

Le serveur démarre sur : `http://localhost:3000`  
Documentation Swagger : `http://localhost:3000/api-docs`

---

## Endpoints

| Méthode | URL | Description |
|--------|-----|-------------|
| GET | /api/articles | Lister tous les articles |
| GET | /api/articles?categorie=Tech | Filtrer par catégorie |
| GET | /api/articles?auteur=Charles | Filtrer par auteur |
| GET | /api/articles?date=2026-03-18 | Filtrer par date |
| GET | /api/articles/:id | Récupérer un article |
| POST | /api/articles | Créer un article |
| PUT | /api/articles/:id | Modifier un article |
| DELETE | /api/articles/:id | Supprimer un article |
| GET | /api/articles/search?query=texte | Rechercher |

---

## Exemples d'utilisation

### Créer un article (POST)
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "Introduction au Web",
    "contenu": "Le développement web consiste à...",
    "auteur": "Charles",
    "date": "2026-03-18",
    "categorie": "Technologie",
    "tags": ["web", "html", "css"]
  }'
```

**Réponse (201) :**
```json
{
  "message": "Article créé avec succès",
  "article": {
    "id": 1,
    "titre": "Introduction au Web",
    "auteur": "Charles",
    "date": "2026-03-18",
    "categorie": "Technologie",
    "tags": ["web", "html", "css"]
  }
}
```

### Lister les articles (GET)
```bash
curl http://localhost:3000/api/articles
```

### Récupérer un article par ID (GET)
```bash
curl http://localhost:3000/api/articles/1
```

### Modifier un article (PUT)
```bash
curl -X PUT http://localhost:3000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{"titre": "Nouveau titre", "categorie": "Développement"}'
```

### Supprimer un article (DELETE)
```bash
curl -X DELETE http://localhost:3000/api/articles/1
```

### Rechercher (GET)
```bash
curl "http://localhost:3000/api/articles/search?query=web"
```

---

## Structure du projet

```
blog-api/
├── server.js              # Point d'entrée, config Express + Swagger
├── db.js                  # Connexion SQLite, création de la table
├── models/
│   └── Article.js         # Requêtes SQL (CRUD)
├── controllers/
│   └── articleController.js  # Logique métier, validation
├── routes/
│   └── articles.js        # Définition des routes + docs Swagger
├── package.json
└── README.md
```

## Codes HTTP utilisés

| Code | Signification |
|------|--------------|
| 200 | OK |
| 201 | Création réussie |
| 400 | Bad Request (données invalides) |
| 404 | Article non trouvé |
| 500 | Erreur serveur interne |

## Technologies

- **Node.js** avec **Express** (serveur)
- **SQLite** via `better-sqlite3` (base de données)
- **Swagger UI** (documentation API)
