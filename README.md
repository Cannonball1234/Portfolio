# Portfolio (Astro)

## Starten
| Befehl | Zweck |
|---|---|
| `npm install` | einmalig (Node ab 22.23.4, empfohlen 24) |
| `npm run dev` | Vorschau auf http://localhost:4321 |
| `npm run platzhalter` | offene Texte anzeigen |
| `npm run build` | Seite nach `dist/` bauen |

## Wo schreibe ich was?
| Inhalt | Datei |
|---|---|
| Name, Über mich, Ziele, Kontakt, Ausbildung, Zertifikate | `src/data/profil.ts` |
| Projekte (eine Datei pro Projekt) | `src/content/projekte/*.md` |
| Projektbilder | `src/assets/` |
| GitHub-Adresse | `astro.config.mjs` |
| Farben | `src/styles/global.css` (oben) |

## Veröffentlichen
| Schritt | Aktion |
|---|---|
| 1 | Auf GitHub ein öffentliches Repo `DEIN-NAME.github.io` anlegen (exakt dein Benutzername) |
| 2 | Im Repo: Settings → Pages → Source: **GitHub Actions** |
| 3 | `git init -b main && git add . && git commit -m "Portfolio"` |
| 4 | `git remote add origin https://github.com/DEIN-NAME/DEIN-NAME.github.io.git && git push -u origin main` |
| 5 | Tab „Actions“ abwarten, dann `https://DEIN-NAME.github.io` öffnen |

`package-lock.json` mit committen, sonst schlägt der Build auf GitHub fehl.
