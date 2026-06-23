# MLK Campus - Site CFA nouvelle generation

Prototype complet HTML/CSS/JavaScript avec hero photo, section video, structure CMS Google Sheets et recommandations UX/UI/CRO.

## Fichiers livres

- `index.html` : page complete du site
- `styles.css` : direction artistique, responsive, accessibilite
- `script.js` : interactions, animations, chargement CMS JSON
- `google-apps-script.js` : endpoint JSON a deployer depuis Google Apps Script
- `design-strategy.md` : sitemap, wireframes, UX, SEO, CRO, accessibilite
- `assets/mlk-campus-hero-photo.jpg` : photo hero optimisee
- `assets/mlk-campus-hero.mp4` : extrait video optimise pour la section video
- `assets/mlk-campus-poster.jpg` : image poster de la video

## Brancher Google Sheets

1. Creer un Google Sheet avec les onglets suivants : `Formations`, `Actualites`, `FAQ`, `Temoignages`, `Statistiques`.
2. Coller le contenu de `google-apps-script.js` dans Extensions > Apps Script.
3. Deployer en application web, acces public en lecture.
4. Copier l'URL de deploiement.
5. Dans `script.js`, remplacer la valeur vide de `CMS_ENDPOINT` par cette URL.

## Structure des onglets

### Formations

| Nom | Domaine | Description | Places disponibles | Date rentree | Statut |
| --- | --- | --- | --- | --- | --- |
| Monteur audiovisuel | Audiovisuel | ... | 5 | 2026-11 | Ouvert |

### Actualites

| Titre | Image | Date | Description |
| --- | --- | --- | --- |
| Premiere rentree | ... | Novembre 2026 | ... |

### FAQ

| Question | Reponse |
| --- | --- |
| Les formations sont-elles gratuites ? | Oui... |

### Temoignages

| Nom | Fonction | Texte |
| --- | --- | --- |
| ... | ... | ... |

### Statistiques

| Indicateur | Valeur |
| --- | --- |
| Nombre d'apprentis | 20 |
| Nombre de partenaires | A venir |
| Nombre de formations | 4 |
| Taux d'insertion | Objectif 80 % |
