# Maquette du site du Club Subaquatique Lorientais (CSL)

Maquette HTML de présentation, publiée sur **csl56.test.geo-diving.fr**.
Le site définitif sera construit dans **Google Sites** (offre Google pour les associations). La maquette n'utilise que des éléments reproductibles dans Sites.

## Contenu

- `index.html` : Accueil
- `club.html` : Le Club
- `ecole.html` : École de plongée (N1 à MF1, une seule page pour le référencement)
- `exploration.html` : Exploration (sites, sorties, bateaux)
- `decouvrir.html` : Découvrir la plongée (baptêmes)
- `apnee.html` : Apnée (et tir sur cible)
- `handisub.html` : Handisub
- `biologie.html` : Biologie sous-marine
- `nitrox.html` : Nitrox
- `tiv.html` : Inspection des bouteilles (TIV)
- `developpement-durable.html` : Développement durable (sous-page du Club)
- `css/style.css` : styles communs (couleurs du logo : orange `#F26514`, turquoise `#00A3BA`, noir `#111111` ; turquoise foncé `#006F80` pour les liens ; polices Montserrat et Lato)
- `js/maquette.js` : menu mobile et bouton « Afficher les blocs Google Sites » (aides de présentation, inutiles dans Sites)

Site 100 % statique : aucun code serveur, aucune base de données, aucune compilation.

## Déploiement sur le sous-domaine

Faire pointer le virtual host de `csl56.test.geo-diving.fr` sur ce dossier, puis mettre à jour avec un `git pull`.
La balise `noindex` empêche le référencement de la maquette.

## Correspondance avec Google Sites

| Maquette | Google Sites |
| --- | --- |
| Menu en haut, logo + nom | Paramètres > Navigation : en haut ; logo et favicon dans Paramètres > Images de marque |
| Couleurs | Thème personnalisé : orange `#F26514` (boutons, texte noir), noir et turquoise clair pour les sections |
| Grand visuel d'accueil | En-tête de type « Couverture » |
| Visuel des autres pages | En-tête de type « Bannière » |
| Fonds blanc / bleu clair / bleu marine | Style de section : Normal / Accentué 1 / Accentué 2 |
| Boutons | Bloc « Bouton » |
| Grilles de 3 cartes | Mise en page 3 colonnes (image + texte) |
| FAQ dépliable | Bloc « Texte réductible » |
| Carte | Intégrer : Google Maps |
| Prochaines sorties | Intégrer : Google Agenda du Club |
| Formulaire de contact | Intégrer : Google Forms |
| Pied de page | Pied de page du site (texte) |

À ne pas prévoir dans Sites : barre fixe en bas sur mobile, espace membre avec identifiant, code serveur, pied de page mis en forme librement.

## Textes à compléter

Les éléments entre crochets (`[ADRESSE DU LOCAL]`, `[DATE]`, réponses de la FAQ…) et les photos (« Photo à venir »).
