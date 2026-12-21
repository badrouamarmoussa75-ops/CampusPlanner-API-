const express = require('express');
const cors = require('cors');
// Serveur REST API pour CampusPlanner
const app = express();
app.use(cors());
app.use(express.json());

let taches = [
  { id: 't1', titre: 'TP5 Expo Router', module: 'Développement Mobile', dateLimite: '2026-12-25', priorite: 'haute', terminee: true },
  { id: 't2', titre: 'Projet Mini-Projet', module: 'Développement Mobile', dateLimite: '2027-01-16', priorite: 'haute', terminee: false },
  { id: 't3', titre: 'Préparation Contrôle IA', module: 'Intelligence Artificielle', dateLimite: '2026-12-28', priorite: 'moyenne', terminee: false },
  { id: 't4', titre: 'Rapport Web Services', module: 'Services Web', dateLimite: '2026-12-20', priorite: 'haute', terminee: false },
  { id: 't5', titre: 'Exercices Flexbox', module: 'Développement Mobile', dateLimite: '2026-12-10', priorite: 'basse', terminee: true },
  { id: 't6', titre: 'Synthèse Réseaux', module: 'Réseaux & Sécurité', dateLimite: '2027-01-05', priorite: 'moyenne', terminee: false },
  { id: 't7', titre: 'Projet Base de Données', module: 'Bases de Données', dateLimite: '2027-01-10', priorite: 'haute', terminee: false },
  { id: 't8', titre: 'Recherche NLP', module: 'Intelligence Artificielle', dateLimite: '2027-01-12', priorite: 'basse', terminee: false }
];

// GET /api/taches - Liste des tâches avec filtres
app.get('/api/taches', (req, res) => {
  let resultats = [...taches];
  const { q, priorite, status } = req.query;

  if (q) {
    resultats = resultats.filter(t =>
      t.titre.toLowerCase().includes(q.toLowerCase()) ||
      t.module.toLowerCase().includes(q.toLowerCase())
    );
  }
  if (priorite) {
    resultats = resultats.filter(t => t.priorite === priorite);
  }
  if (status === 'completed') {
    resultats = resultats.filter(t => t.terminee === true);
  } else if (status === 'pending') {
    resultats = resultats.filter(t => t.terminee === false);
  }

  res.json(resultats);
});

// GET /api/taches/:id - Détail d'une tâche
app.get('/api/taches/:id', (req, res) => {
  const tache = taches.find(t => t.id === req.params.id);
  if (!tache) return res.status(404).json({ error: 'Tâche introuvable' });
  res.json(tache);
});

// POST /api/taches - Création d'une tâche
app.post('/api/taches', (req, res) => {
  const { titre, module, dateLimite, priorite } = req.body;
  if (!titre || !module || !dateLimite) {
    return res.status(400).json({ error: 'Champs obligatoires manquants' });
  }

  const nouvelleTache = {
    id: 't' + Date.now(),
    titre,
    module,
    dateLimite,
    priorite: priorite || 'moyenne',
    terminee: false
  };

  taches.push(nouvelleTache);
  res.status(201).json(nouvelleTache);
});

// PUT /api/taches/:id - Mise à jour d'une tâche
app.put('/api/taches/:id', (req, res) => {
  const index = taches.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Tâche introuvable' });

  taches[index] = { ...taches[index], ...req.body };
  res.json(taches[index]);
});

// DELETE /api/taches/:id - Suppression d'une tâche
app.delete('/api/taches/:id', (req, res) => {
  const index = taches.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Tâche introuvable' });

  taches.splice(index, 1);
  res.json({ message: 'Tâche supprimée avec succès' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur REST API CampusPlanner démarré sur http://localhost:${PORT}`);
});