# 📚 Mangathèque personnelle — FoudreBleue

**Une bibliothèque numérique personnelle pour organiser, consulter et suivre une collection de mangas.**

🌐 **Site en ligne :** https://roman-projets.github.io/foudrebleue_manga/

---

## Présentation

La Mangathèque est un site web personnel développé pour recenser une collection de mangas et faciliter son suivi au quotidien.

Chaque série dispose de sa propre fiche avec des informations utiles : titres, tomes, couvertures, synopsis, état de lecture et, lorsque cela est disponible, un lien vers un extrait promotionnel.

L'interface permet de parcourir la collection, de retrouver rapidement une série et de distinguer les mangas lus, en cours de lecture ou encore à lire.

## Fonctionnalités

### Organisation de la collection

- Classement des séries par ordre alphabétique.
- Présentation des mangas et de leurs tomes.
- Affichage des couvertures.
- Fiches détaillées avec synopsis.
- Indication de l'état de lecture des tomes.
- Identification des projets de vente, des mangas à vendre et des mangas vendus.
- Section dédiée aux extraits promotionnels présents dans la collection.

### Recherche et filtres

Plusieurs outils permettent de retrouver rapidement un manga :

- Recherche par nom.
- Filtrage alphabétique.
- Filtrage par type : Shônen, Shôjo, Seinen, BL, Yaoi, Manhwa, Light Novel et Global Manga.
- Filtrage par éditeur.
- Filtrage selon le statut de vente.
- Affichage des favoris.
- Affichage des tomes absents.

### Suivi de lecture

Les statuts permettent de distinguer les tomes :

- 🔴 **À lire**
- 🟠 **En cours de lecture**
- 🟢 **Lu**

Des compteurs récapitulatifs présentent notamment le nombre de tomes, de séries et la répartition de la progression de lecture.

### Navigation et ergonomie

- Fiches de séries dépliables pour consulter les détails sans surcharger l'affichage.
- Boutons de retour en haut et en bas de page.
- Fonction de rechargement de la page.
- Menu de navigation adapté aux différents écrans.
- Mise en page responsive pour ordinateur, tablette et téléphone.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| **HTML5** | Structure des pages, fiches et contenus de la collection. |
| **CSS3** | Mise en forme, identité visuelle, animations et adaptation mobile. |
| **JavaScript** | Recherche, filtres, interactions et gestion dynamique de l'affichage. |

Le projet repose sur les technologies natives du Web, sans framework front-end obligatoire.

## Structure du projet

Les principaux fichiers du site sont organisés de la manière suivante :

```text
foudrebleue_manga/
│
├── index.html
│   └── Structure et contenu de la mangathèque
│
├── Liste de mes Mangas.css
│   └── Styles, mise en page, animations et responsive design
│
├── Liste de mes mangas.js
│   └── Recherche, filtres et interactions JavaScript
│
├── Images/
│   └── Couvertures, illustrations et éléments graphiques
│
└── Autres ressources/
    └── Fonds, icônes et ressources utilisées par le site
```

*L'arborescence exacte des dossiers d'images et de ressources peut varier selon la version du projet.*

## Utilisation

Le site est accessible directement depuis un navigateur :

1. Ouvrir la [Mangathèque en ligne](https://roman-projets.github.io/foudrebleue_manga/).
2. Parcourir la collection ou utiliser la barre de recherche.
3. Appliquer les filtres pour affiner les résultats.
4. Déplier une fiche pour consulter son synopsis et les informations associées.
5. Utiliser les statuts et les indicateurs pour suivre la collection.

## Installation et lancement en local

Pour consulter ou modifier le projet sur un ordinateur :

1. Récupérer le dépôt GitHub.
2. Ouvrir le dossier du projet.
3. Ouvrir `index.html` dans un navigateur.

Pour un environnement de développement plus pratique, il est possible d'utiliser l'extension **Live Server** de Visual Studio Code.

Aucune étape de compilation n'est nécessaire pour les fichiers HTML, CSS et JavaScript natifs.

## Publication avec GitHub Pages

Le projet est publié avec **GitHub Pages** à partir du dépôt GitHub.

Site accessible ici :

**https://roman-projets.github.io/foudrebleue_manga/**

Les modifications apportées aux fichiers du dépôt peuvent être envoyées sur GitHub afin de mettre à jour le projet publié, selon la configuration de GitHub Pages.

## Responsive design

L'interface possède des règles CSS spécifiques selon la largeur de l'écran.

- **Ordinateur :** affichage large, filtres et navigation adaptés à un grand écran.
- **Tablette :** réorganisation des éléments pour conserver une navigation confortable.
- **Téléphone :** menu compact, filtres réorganisés et couvertures adaptées à l'écran.

## Objectifs du projet

Ce projet a été conçu pour :

- Centraliser les informations d'une collection personnelle.
- Faciliter le suivi de lecture des mangas.
- Retrouver rapidement une série ou un tome.
- Mettre en pratique le développement front-end.
- Travailler la structuration HTML, le design CSS et la logique JavaScript.
- Concevoir une interface utilisable sur ordinateur comme sur mobile.

## Auteur

**Roman GOMES — FoudreBleue**

Projet personnel réalisé avec HTML, CSS et JavaScript.

---

*Ce dépôt contient le code source de la Mangathèque personnelle. Les mangas, couvertures, synopsis et autres éléments éditoriaux restent la propriété de leurs ayants droit respectifs.*
