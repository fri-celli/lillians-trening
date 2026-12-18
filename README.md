# Lillians trening

Et personlig treningsprogram laget av Frikk til Lillian. Siden har to visninger:

- **Enkel visning** (standard): stor tekst, dagens økt, en kropp man kan trykke på, og guidet økt med pausetimer.
- **3D-visning**: en hologramkropp man kan snurre og trykke på.

Alt fungerer uten innlogging og uten nett etter første besøk. Fremgangen lagres på telefonen.

## Endre programmet

Alle øvelser, økter og tekster ligger i `js/program.js`.

## Legge til egne videoer

1. Legg videofilen i mappen `videos/`, for eksempel `videos/reis-deg.mp4`.
2. Åpne `js/program.js` og legg til `video: 'videos/reis-deg.mp4',` på øvelsen.

Da vises videoen på øvelsessiden, med en knapp for å bytte til tegningen.

## Filer

- `index.html`, `css/app.css`, `js/app.js`: selve appen
- `js/figure.js`: de animerte øvelsestegningene
- `js/body3d.js`, `models/body.gltf.json`: 3D-kroppen (modellert i Blender)
- `img/`: kroppen forfra og bakfra, med kart over kroppsdelene
- `vendor/`: three.js, lagret lokalt så siden virker i mange år
- `sw.js`, `manifest.webmanifest`, `icons/`: gjør at siden kan legges på hjem-skjermen og virker uten nett
