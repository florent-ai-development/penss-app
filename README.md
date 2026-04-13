# Penss' - Application de Suivi Psychologique

Une application mobile gratuite et sans backend pour le suivi psychologique basée sur les principes de la Thérapie Cognitive et Comportementale (TCC).

## Start the project

Install dependencies
```bash
npm i
```

Start the project

```bash
npm run dev
```

## 🌟 Fonctionnalités

### 1. **Les Colonnes de Beck**
Processus en 5 étapes pour traiter les événements émotionnels :
- **Étape 1** : Détail de la situation
- **Étape 2** : Identification des émotions ressenties (négatives et positives)
- **Étape 3** : Pensées automatiques
- **Étape 4** : Pensées rationnelles et identification des distorsions cognitives
- **Étape 5** : Réévaluation de l'émotion

### 2. **Gestion des Événements**
- Liste des événements actuels
- Archivage des événements passés
- Détails complets de chaque événement
- Possibilité de supprimer des événements

### 3. **Évaluation du Stress**
- Enregistrement rapide du niveau de stress
- Visualisation en temps réel avec emojis
- Historique des mesures

### 4. **Statistiques**
- Vue d'ensemble des événements recensés
- Graphiques de tendances temporelles
- Analyse des émotions les plus fréquentes
- Graphiques circulaires et à barres

## 🎨 Design

L'application utilise :
- Un design moderne avec des gradients cyan/bleu
- Interface mobile optimisée
- Animations fluides
- Typographie claire et accessible

## 💾 Stockage des Données

Toutes les données sont stockées localement dans le navigateur via `localStorage` :
- Aucun serveur requis
- Vos données restent privées
- Accès hors ligne

## 🛠️ Technologies

- **React** avec TypeScript
- **React Router** pour la navigation
- **Tailwind CSS** pour le styling
- **Recharts** pour les graphiques
- **Lucide React** pour les icônes

## 📱 Pages de l'Application

1. **Accueil** (`/`) - Dashboard principal avec accès rapide
2. **Nouvel Événement** (`/new-event`) - Flux des Colonnes de Beck
3. **Mes Événements** (`/events`) - Liste des événements actifs
4. **Détail d'Événement** (`/events/:id`) - Vue détaillée
5. **Événements Archivés** (`/archived`) - Historique
6. **Évaluation du Stress** (`/stress`) - Mesure rapide
7. **Statistiques** (`/statistics`) - Analyses et graphiques

## 🧠 Concepts Thérapeutiques

### Distorsions Cognitives Identifiées
- Catastrophisation
- Tout ou rien
- Raisonnement émotionnel
- Amplification du négatif
- Disqualification du positif
- Inférence arbitraire
- Prémonition
- Lecture mentale
- Autocritique
- Blâme
- Abstraction sélective
- Surgénéralisation
- Étiquetage
- Fausses obligations

### Émotions Trackées
**Négatives :** Peur, Dégoût, Tristesse, Colère, Anxiété, Stress, etc.
**Positives :** Joie, Confiance, Calme, Motivation, etc.

## ⚠️ Avertissement

Cette application est un outil de soutien et ne remplace pas un suivi professionnel. Pour toute situation nécessitant une aide psychologique, veuillez consulter un professionnel de santé mentale.

## 🚀 Utilisation

L'application est conçue pour être simple et intuitive :
1. Cliquez sur le bouton central pour enregistrer un nouvel événement
2. Suivez les 5 étapes guidées
3. Consultez vos statistiques et vos progrès
4. Archivez les événements traités

---

**Penss'** - Votre compagnon gratuit pour le bien-être mental 🧠💙
