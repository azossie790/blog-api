const Article = require('../models/Article');

const ArticleController = {

  // GET /api/articles
  getAll: (req, res) => {
    try {
      const { categorie, auteur, date } = req.query;
      const articles = Article.getAll({ categorie, auteur, date });
      res.status(200).json({ articles });
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
  },

  // GET /api/articles/search?query=texte
  search: (req, res) => {
    try {
      const { query } = req.query;
      if (!query || query.trim() === '') {
        return res.status(400).json({ error: 'Paramètre query requis' });
      }
      const articles = Article.search(query.trim());
      res.status(200).json({ articles });
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
  },

  // GET /api/articles/:id
  getById: (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

      const article = Article.getById(id);
      if (!article) return res.status(404).json({ error: 'Article non trouvé' });

      res.status(200).json({ article });
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
  },

  // POST /api/articles
  create: (req, res) => {
    try {
      const { titre, contenu, auteur, date, categorie, tags } = req.body;

      // Validation des champs obligatoires
      if (!titre || titre.trim() === '') {
        return res.status(400).json({ error: 'Le titre est obligatoire' });
      }
      if (!contenu || contenu.trim() === '') {
        return res.status(400).json({ error: 'Le contenu est obligatoire' });
      }
      if (!auteur || auteur.trim() === '') {
        return res.status(400).json({ error: 'L\'auteur est obligatoire' });
      }
      if (!categorie || categorie.trim() === '') {
        return res.status(400).json({ error: 'La catégorie est obligatoire' });
      }
      if (tags && !Array.isArray(tags)) {
        return res.status(400).json({ error: 'Les tags doivent être un tableau' });
      }

      const article = Article.create({ titre: titre.trim(), contenu: contenu.trim(), auteur: auteur.trim(), date, categorie: categorie.trim(), tags: tags || [] });
      res.status(201).json({ message: 'Article créé avec succès', article });
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
  },

  // PUT /api/articles/:id
  update: (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

      if (req.body.tags && !Array.isArray(req.body.tags)) {
        return res.status(400).json({ error: 'Les tags doivent être un tableau' });
      }

      const article = Article.update(id, req.body);
      if (!article) return res.status(404).json({ error: 'Article non trouvé' });

      res.status(200).json({ message: 'Article mis à jour avec succès', article });
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
  },

  // DELETE /api/articles/:id
  delete: (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) return res.status(400).json({ error: 'ID invalide' });

      const deleted = Article.delete(id);
      if (!deleted) return res.status(404).json({ error: 'Article non trouvé' });

      res.status(200).json({ message: `Article ${id} supprimé avec succès` });
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur', details: err.message });
    }
  }
};

module.exports = ArticleController;
