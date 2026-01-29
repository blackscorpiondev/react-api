# Annuaire des Utilisateurs

Une application React qui affiche une liste d'utilisateurs provenant de l'API JSONPlaceholder dans un tableau moderne et élégant.

## Description

Cette application a été développée dans le cadre d'un exercice pratique pour apprendre à consommer des API avec React. Elle utilise les hooks React (useState et useEffect) pour gérer l'état et le cycle de vie des composants, et Axios pour effectuer des requêtes HTTP.

## Fonctionnalités

- Affichage d'une liste d'utilisateurs sous forme de tableau
- Séparation automatique du nom complet en prénom et nom
- Affichage des informations complètes : ID, nom, prénom, email, téléphone et entreprise
- Design moderne et responsive avec effets de survol
- Gestion des états de chargement et d'erreur
- Animation de chargement pendant la récupération des données

## Technologies utilisées

- React (avec hooks)
- Axios (pour les requêtes HTTP)
- CSS3 (pour le style et les animations)
- JSONPlaceholder API (source de données)

## Structure du projet

```
src/
├── components/
│   ├── UserList.js    # Composant principal qui récupère et affiche les utilisateurs
│   └── UserCard.js    # Composant pour l'affichage individuel des utilisateurs
├── App.js             # Composant racine de l'application
├── styles.css         # Styles globaux de l'application
└── tableStyles.css    # Styles spécifiques pour le tableau
```

## Installation et exécution

1. Clonez ce dépôt sur votre machine locale
2. Naviguez vers le répertoire du projet
3. Installez les dépendances avec la commande :
   ```
   npm install
   ```
4. Lancez l'application en mode développement avec :
   ```
   npm start
   ```
   L'application sera accessible à l'adresse [http://localhost:3000](http://localhost:3000).

## API utilisée

Cette application utilise l'API JSONPlaceholder pour récupérer les données des utilisateurs :
- URL : https://jsonplaceholder.typicode.com/users

## Crédits

Projet réalisé dans le cadre d'un exercice pratique sur la consommation d'API avec React.
