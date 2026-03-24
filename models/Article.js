const db = require('../db');

const ArticleModel = {

  // Récupérer tous les articles (avec filtres optionnels)
  getAll: (filters = {}) => {
    let query = 'SELECT * FROM articles WHERE 1=1';
    const params = [];

    if (filters.categorie) {
      query += ' AND LOWER(categorie) = LOWER(?)';
      params.push(filters.categorie);
    }
    if (filters.auteur) {
      query += ' AND LOWER(auteur) = LOWER(?)';
      params.push(filters.auteur);
    }
    if (filters.date) {
      query += ' AND date = ?';
      params.push(filters.date);
    }

    query += ' ORDER BY created_at DESC';
    const articles = db.prepare(query).all(...params);
    return articles.map(a => ({ ...a, tags: JSON.parse(a.tags) }));
  },

  // Récupérer un article par ID
  getById: (id) => {
    const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
    if (!article) return null;
    return { ...article, tags: JSON.parse(article.tags) };
  },

  // Créer un article
  create: (data) => {
    const stmt = db.prepare(`
      INSERT INTO articles (titre, contenu, auteur, date, categorie, tags)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      data.titre,
      data.contenu,
      data.auteur,
      data.date || new Date().toISOString().split('T')[0],
      data.categorie,
      JSON.stringify(data.tags || [])
    );
    return ArticleModel.getById(result.lastInsertRowid);
  },

  // Mettre à jour un article
  update: (id, data) => {
    const existing = ArticleModel.getById(id);
    if (!existing) return null;

    const updated = {
      titre: data.titre ?? existing.titre,
      contenu: data.contenu ?? existing.contenu,
      auteur: data.auteur ?? existing.auteur,
      date: data.date ?? existing.date,
      categorie: data.categorie ?? existing.categorie,
      tags: data.tags ?? existing.tags,
    };

    db.prepare(`
      UPDATE articles 
      SET titre = ?, contenu = ?, auteur = ?, date = ?, categorie = ?, tags = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(updated.titre, updated.contenu, updated.auteur, updated.date, updated.categorie, JSON.stringify(updated.tags), id);

    return ArticleModel.getById(id);
  },

  // Supprimer un article
  delete: (id) => {
    const existing = ArticleModel.getById(id);
    if (!existing) return false;
    db.prepare('DELETE FROM articles WHERE id = ?').run(id);
    return true;
  },

  // Rechercher des articles
  search: (query) => {
    const articles = db.prepare(`
      SELECT * FROM articles 
      WHERE LOWER(titre) LIKE LOWER(?) OR LOWER(contenu) LIKE LOWER(?)
      ORDER BY created_at DESC
    `).all(`%${query}%`, `%${query}%`);
    return articles.map(a => ({ ...a, tags: JSON.parse(a.tags) }));
  }
};

module.exports = ArticleModel;
