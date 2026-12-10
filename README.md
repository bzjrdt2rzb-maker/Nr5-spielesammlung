# Spielesammlung

Startseite mit Links zu allen Spielen und Apps:
<https://bzjrdt2rzb-maker.github.io/Nr5-spielesammlung/>

| Eintrag | Art | Link | Repo |
| --- | --- | --- | --- |
| Papierfresser | Spiel | <https://bzjrdt2rzb-maker.github.io/Nr2/> | [Nr2](https://github.com/bzjrdt2rzb-maker/Nr2) |
| Hexwelt | Spiel | <https://bzjrdt2rzb-maker.github.io/Nr4-tiles/> | [Nr4-tiles](https://github.com/bzjrdt2rzb-maker/Nr4-tiles) |
| Salon Mähgnifique | Spiel | <https://bzjrdt2rzb-maker.github.io/Nr6-Schafe/> | [Nr6-Schafe](https://github.com/bzjrdt2rzb-maker/Nr6-Schafe) |
| Dino-Grabung | Spiel | <https://bzjrdt2rzb-maker.github.io/Nr7-dino/> | [Nr7-dino](https://github.com/bzjrdt2rzb-maker/Nr7-dino) |
| Escape Room | Spiel | <https://bzjrdt2rzb-maker.github.io/Nr8-Spiel/> | [Nr8-Spiel](https://github.com/bzjrdt2rzb-maker/Nr8-Spiel) |
| Rätsel-Rallye | Spiel | <https://bzjrdt2rzb-maker.github.io/Nr9-Puzzle/> | [Nr9-Puzzle](https://github.com/bzjrdt2rzb-maker/Nr9-Puzzle) |
| Mathe-Arena | Lernspiel | <https://bzjrdt2rzb-maker.github.io/Nr10-Mathe/> | [Nr10-Mathe](https://github.com/bzjrdt2rzb-maker/Nr10-Mathe) |
| Nr3 for PowerPoint | App | <https://bzjrdt2rzb-maker.github.io/Nr3-for-PowerPoint/studio.html> | [Nr3-for-PowerPoint](https://github.com/bzjrdt2rzb-maker/Nr3-for-PowerPoint) |
| Länder-Kilometer | App | <https://bzjrdt2rzb-maker.github.io/RepoNR1/> | [RepoNR1](https://github.com/bzjrdt2rzb-maker/RepoNR1) |

Jedes dieser Spiele bzw. jede App hat einen Link zurück zur Spielesammlung.

## Funktionen

- Filter (Alle / Spiele / Apps) und Suche (Enter öffnet den ersten Treffer, Esc leert die Suche)
- „Zuletzt gespielt“: Die Seite merkt sich im Browser, was zuletzt geöffnet wurde, und bietet oben „… weiterspielen“ an
- „Zufallsspiel“ springt zu einem zufälligen Spiel
- Läuft ohne Build-Schritt: `index.html`, `style.css`, `app.js`

## Neues Spiel hinzufügen

In `index.html` eine weitere `<li class="card">` nach dem Muster der vorhandenen Karten einfügen
(`data-kind="game"` oder `"app"`, Akzentfarben über `--c1`, `--c2`, `--glow`).
Für ein Spiel, das noch nicht fertig ist, die Klasse `soon` und einen deaktivierten Knopf verwenden (siehe „Schafe“).

## Veröffentlichen (GitHub Pages)

Repo → *Settings* → *Pages* → *Source: Deploy from a branch* → Branch mit `index.html` wählen → *Save*.
