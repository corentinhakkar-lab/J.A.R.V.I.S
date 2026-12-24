# Jarvis

Journée, quêtes, sport, argent, échecs et courses au même endroit. Une page, sans serveur ni compte.

## Mettre en ligne (GitHub Pages)

1. Crée un dépôt public, par exemple `Jarvis`.
2. Add file → Upload files : envoie **tous** les fichiers de ce dossier, à la racine.
3. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
4. Ouvre `https://<ton-pseudo>.github.io/<dépôt>/`.

Pour mettre à jour : renvoie les fichiers, ils remplacent les anciens. Recharge ensuite la page.

## Écran d'accueil

iPhone (Safari) : Partager → Sur l'écran d'accueil. Android (Chrome) : ⋮ → Installer l'application.

L'iPhone ne donne pas la reconnaissance vocale aux pages ajoutées à l'écran d'accueil : le bouton micro y ouvre le clavier, dont le micro sert à dicter (Réglages de l'iPhone → Général → Clavier → Activer Dictée).

## Données

Elles restent dans le navigateur de l'appareil : rien n'est envoyé, rien ne passe d'un appareil à l'autre tout seul. Réglages → Données → « Tout sauvegarder » crée un fichier ; « Choisir des fichiers » le reprend.

Si Dashboard, Finances, Entraînement ou Huitième rangée sont à la même adresse `<ton-pseudo>.github.io`, Jarvis partage leurs données : un changement fait dans l'un se voit dans l'autre. N'ouvre pas les deux en même temps.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Jarvis : accueil, réglages, assistant |
| `dashboard.html`, `quetes.html`, `entrainement.html`, `finances.html`, `courses.html`, `echecs.html` | les applis |
| `chess.js`, `mini.js`, `stockfish-18-lite-single.js`, `.wasm`, `problemes.json`, `ouvertures.json` | les échecs |
| `logo.svg`, `icon-*.png`, `favicon-32.png` | logo et icônes |
| `manifest.webmanifest`, `sw.js` | installation et mode hors ligne |

## Licences

Stockfish.js 18 (GPLv3, `LICENCE-Stockfish.txt`, code : https://github.com/nmrugg/stockfish.js), chess.js (BSD, `LICENCE-chessjs.txt`), pièces de Colin M.L. Burnett (CC BY-SA 3.0), problèmes et ouvertures Lichess (CC0).
