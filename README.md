# 🛒 Panier d'achat - Projet JavaScript

Un panier d'achat interactif et moderne développé avec HTML, CSS, JavaScript et Bootstrap 5.

## ✨ Fonctionnalités

- ✅ **Gestion de la quantité** : Augmenter ou diminuer la quantité avec les boutons + et -
- ✅ **Suppression d'articles** : Réinitialiser la quantité à 0 (produit reste visible mais grisé)
- ✅ **Système de favoris** : Aimer des articles avec le bouton cœur
- ✅ **Calcul automatique** : Prix total mis à jour en temps réel selon la quantité
- ✅ **Design moderne** : Interface élégante avec animations et effets visuels
- ✅ **Responsive** : Compatible mobile, tablette et desktop

## 🎨 Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Animations, gradients, transitions
- **JavaScript** : Manipulation du DOM, événements
- **Bootstrap 5** : Framework CSS pour le responsive design
- **Bootstrap Icons** : Icônes modernes
- **Google Fonts (Poppins)** : Typographie élégante

## 🚀 Utilisation

1. Clonez le dépôt :
```bash
git clone https://github.com/VOTRE_USERNAME/checkpoint-js-panier.git
```

2. Ouvrez `index.html` dans votre navigateur

C'est tout ! Aucune installation nécessaire.

## 📁 Structure du projet

```
checkpoint-js-panier/
├── index.html      # Structure HTML
├── style.css       # Styles CSS personnalisés
├── script.js       # Logique JavaScript
└── README.md       # Documentation
```

## 🎯 Fonctionnalités détaillées

### Gestion de la quantité
- Bouton **+** : Augmente la quantité
- Bouton **-** : Diminue la quantité (minimum 0)
- Le bouton **-** est désactivé quand la quantité est à 0

### Suppression
- Cliquer sur "Supprimer" réinitialise la quantité à 0
- Le produit reste visible mais devient grisé
- Tous les boutons sont désactivés après suppression

### Favoris
- Cliquer sur le cœur pour aimer un article
- Le cœur devient rouge et animé quand l'article est aimé

### Calcul du total
- Le total de chaque article = prix unitaire × quantité
- Le total du panier = somme de tous les articles
- Mise à jour automatique en temps réel

## 📱 Responsive Design

- **Desktop** : 3 colonnes de produits
- **Tablette** : 2 colonnes de produits
- **Mobile** : 1 colonne de produits

## 🎨 Design

- Design moderne avec gradients
- Animations fluides
- Cartes produits avec ombres et effets hover
- Badges pour catégoriser les produits
- Interface intuitive et élégante

## 👨‍💻 Auteur

Développé dans le cadre d'un checkpoint JavaScript

## 📝 Licence

Ce projet est libre d'utilisation pour des fins éducatives.

