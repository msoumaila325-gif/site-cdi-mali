# Site du CDI – Commissariat au Développement Institutionnel

Site web en **React** (outil de développement : **Vite**). Pas de base de données : tous les contenus sont dans des fichiers texte faciles à modifier.

## 1. Mettre le site en ligne tout de suite

Le dossier **`dist`** (livré à part dans `CDI-site-en-ligne.zip`) est déjà compilé.
Il suffit de **copier tout son contenu** sur l'hébergement, dans le dossier public du site (souvent `public_html` ou `www`).

- Aucun réglage du serveur n'est nécessaire : les adresses des pages sont du type `cdi.gouv.ml/#/mission`.
- Le site marche aussi dans un sous-dossier, par exemple `monserveur.ml/cdi/`.

## 2. Travailler sur le site (mode développement)

Il faut **Node.js 18 ou plus récent** (https://nodejs.org).

```bash
npm install      # une seule fois : installe React et Vite
npm run dev      # lance le site en local sur http://localhost:5173, avec mise à jour en direct
npm run build    # fabrique le dossier « dist » à mettre en ligne
```

Après chaque modification, refaire `npm run build`, puis remplacer le contenu en ligne par le nouveau dossier `dist`.

## 3. Modifier les contenus

Tout est dans `src/contenu/` :

| Fichier | Contenu |
|---|---|
| `site.js` | Coordonnées, nom du Commissaire, devise, menu, lien Facebook |
| `actualites.js` | Actualités (la plus récente en premier) |
| `pages.js` | Pages fixes (Mission, Création, Organisation, Mot du Commissaire, Démarches, Mentions légales), programmes, textes et règlements, agenda, anciens Commissaires |

**Ajouter une actualité** : dans `actualites.js`, copier un bloc `{ … }`, le coller en haut de la liste, changer `slug`, `date`, `titre`, `resume`, `corps`.
Pour une photo : la mettre dans `public/images/actualites/` et écrire par exemple `image: 'images/actualites/atelier-epef.jpg'`.

**Ajouter un texte officiel (PDF)** : mettre le PDF dans `public/documents/`, puis dans `pages.js`, liste `TEXTES`, écrire `lien: 'documents/nom-du-fichier.pdf'`.

**Emplacements à compléter** : tout passage écrit `${AC('…')}` dans `pages.js` s'affiche surligné en jaune sur le site. Remplacer le passage entier par le vrai texte.

### Contenus de démonstration (faux textes et images d'illustration)

Pour que la démonstration soit complète, certains endroits sont remplis avec des **contenus fictifs**, toujours signalés sur le site :

| Où | Comment c'est signalé | Comment le remplacer |
|---|---|---|
| Blocs de texte dans `pages.js` écrits `PROV(…)` (Mot du Commissaire, Démarches, Mentions légales, PNEV, CSRE, compléments PDI et SNLCC) | cadre jaune pâle « Texte provisoire » | remplacer tout l'appel `PROV(…)` par le vrai texte (entre accents graves) |
| Actualités, événements, documents et anciens Commissaires marqués `exemple: true` | badge jaune « Texte provisoire » | supprimer le bloc, ou mettre les vrais textes et retirer `exemple: true` |
| Citation du Commissaire sur l'accueil (`citationProvisoire: true` dans `pages.js`) | petite mention sous la citation | écrire la vraie citation et retirer `citationProvisoire: true` |
| Images d'illustration dans `public/images/actualites/*.svg` et portraits `public/images/illustrations/` | étiquette « Image d'illustration » / « Photo à venir » | mettre la vraie photo (ex. `atelier-epef.jpg`) et changer le champ `image:` (ou `photo:`) |
| Bandeau jaune « Version de démonstration » en haut de chaque page | — | supprimer le bloc `bandeau-demo` dans `src/App.jsx` |

Les intitulés complets de **PNEV** et **CSRE** n'ont pas été inventés : ils restent « à confirmer ».

## 4. Ce qui reste à fournir par le CDI

- Le **mot du Commissaire** (texte de la citation de l'accueil et de la page).
- L'**intitulé complet et la présentation** des programmes **PNEV** et **CSRE**, et les compléments sur le PDI et la SNLCC.
- La liste et les photos des **anciens Commissaires**.
- Le contenu de la page **Démarches administratives**.
- Les **photos** des actualités (les images actuelles sont des illustrations).
- Les **PDF** de l'Ordonnance n°01-022, de la Loi n°01-038 et du Décret n°06-551, et les documents de **Politique Publique**.
- La validation de la page **Organisation** (cadre organique de 2006 : a-t-il changé ?) et de la formulation des **missions**.
- Les **mentions légales** (directeur de publication, hébergeur).

## 5. Sources des contenus déjà rédigés

- Journal officiel du Mali et textes publiés : Décret n°06-552/P-RM (cadre organique), Décret n°06-197/PM-RM (Commission de coordination du PDI), Décret n°2024-0094/PT-RM (nomination du Commissaire).
- Page Facebook officielle du CDI (actualités de novembre 2026).

## 6. Structure du projet

```
index.html               page d'entrée
public/images/           logo, armoiries, photo du Commissaire, photos d'actualités
src/main.jsx             démarrage
src/App.jsx              choix de la page selon l'adresse
src/outils.js            dates, recherche, navigation
src/styles.css           tout le design (couleurs en haut du fichier)
src/composants/          en-tête, pied de page, arbre animé, icônes
src/pages/               accueil, rubriques, article
src/contenu/             LES CONTENUS (à modifier)
```

Animations : arbre de l'accueil, carrousel d'actualités, menus, transitions entre pages, en-tête qui se réduit au défilement. Elles se coupent automatiquement si l'ordinateur est réglé en « mouvement réduit ».

## Formulaire de contact (envoi direct)

Le bouton « Envoyer le message » de la page **Contactez-nous** envoie le message directement à **cdi@cdi.gouv.ml**, sans serveur, grâce au service gratuit **FormSubmit** (https://formsubmit.co).

- **Activation (une seule fois)** : au tout premier envoi, FormSubmit écrit à cdi@cdi.gouv.ml un e-mail contenant un lien « Activate Form ». Il faut cliquer dessus. Tant que ce n'est pas fait, les messages ne sont pas transmis (le visiteur est invité à utiliser sa messagerie).
- Les messages arrivent avec l'objet « Site CDI – [motif] objet ». Le bouton « Répondre » répond directement au visiteur.
- Pour changer l'adresse de réception : modifier `email` dans `src/contenu/site.js` (une nouvelle activation sera demandée).
