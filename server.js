const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 8 taches initiales dont 3 terminees -> 37.5%
let taches = [
  { id: 't1', titre: 'TP5 Expo Router', module: 'Developpement Mobile', dateLimite: '2026-12-25', priorite: 'haute', terminee: true },
  { id: 't2', titre: 'Projet Mini-Projet', module: 'Developpement Mobile', dateLimite: '2027-01-16', priorite: 'haute', terminee: false },
  { id: 't3', titre: 'Preparation Controle IA', module: 'Intelligence Artificielle', dateLimite: '2026-12-28', priorite: 'moyenne', terminee: false },
  { id: 't4', titre: 'Rapport Web Services', module: 'Services Web', dateLimite: '2026-12-20', priorite: 'haute', terminee: false },
  { id: 't5', titre: 'Exercices Flexbox', module: 'Developpement Mobile', dateLimite: '2026-12-10', priorite: 'basse', terminee: true },
  { id: 't6', titre: 'Synthese Reseaux', module: 'Reseaux Securite', dateLimite: '2027-01-05', priorite: 'moyenne', terminee: false },
  { id: 't7', titre: 'Projet Base de Donnees', module: 'Bases de Donnees', dateLimite: '2027-01-10', priorite: 'haute', terminee: false },
  { id: 't8', titre: 'Recherche NLP', module: 'Intelligence Artificielle', dateLimite: '2027-01-12', priorite: 'basse', terminee: true }
];

app.get('/api/taches', (req, res) => {
  let resultats = [...taches];
  const { q, status, priorite } = req.query;
  if (q) {
    resultats = resultats.filter(t =>
      t.titre.toLowerCase().includes(q.toLowerCase()) ||
      t.module.toLowerCase().includes(q.toLowerCase())
    );
  }
  if (status === 'completed') resultats = resultats.filter(t => t.terminee);
  if (status === 'pending') resultats = resultats.filter(t => !t.terminee);
  if (priorite) resultats = resultats.filter(t => t.priorite === priorite);
  res.json(resultats);
});

app.get('/api/taches/:id', (req, res) => {
  const tache = taches.find(t => t.id === req.params.id);
  if (!tache) return res.status(404).json({ error: 'Tache introuvable' });
  res.json(tache);
});

app.post('/api/taches', (req, res) => {
  const { titre, module, dateLimite, priorite } = req.body;
  if (!titre || !module || !dateLimite) {
    return res.status(400).json({ error: 'Champs obligatoires manquants' });
  }
  const nouvelle = {
    id: 't' + Date.now(),
    titre,
    module,
    dateLimite,
    priorite: priorite || 'moyenne',
    terminee: false
  };
  taches.push(nouvelle);
  res.status(201).json(nouvelle);
});

app.put('/api/taches/:id', (req, res) => {
  const idx = taches.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tache introuvable' });
  taches[idx] = { ...taches[idx], ...req.body };
  res.json(taches[idx]);
});

app.delete('/api/taches/:id', (req, res) => {
  const idx = taches.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tache introuvable' });
  taches.splice(idx, 1);
  res.json({ message: 'Tache supprimee avec succes' });
});

app.listen(3000, () => console.log('Serveur REST API CampusPlanner demarre sur http://localhost:3000'));