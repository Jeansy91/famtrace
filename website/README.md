# Famtrace Website

Produktseite und Benutzerhandbuch, gebaut mit [Astro](https://astro.build) und
[Starlight](https://starlight.astro.build). Veröffentlicht unter
<https://jeansy91.github.io/famtrace/>.

## Lokal starten

Voraussetzung ist Node 22.

```bash
cd website
npm ci
npm run dev        # http://localhost:4321/famtrace/
npm run build      # Ausgabe nach dist/
npm run preview    # gebaute Seite ansehen
```

Die Volltextsuche funktioniert nur in der gebauten Seite (`build` und
`preview`), nicht mit `npm run dev`.

## Neue Handbuchseite

1. In [`src/data/handbook.ts`](src/data/handbook.ts) nachsehen, welches
   Verzeichnis und welcher Slug für das Thema vorgesehen sind. Neue Themen dort
   eintragen.
2. Datei `src/content/docs/handbuch/<verzeichnis>/<slug>.md` anlegen:

   ```markdown
   ---
   title: Alter eingeben
   description: Ein Satz zum Inhalt.
   sidebar:
     order: 2
   ---

   Text der Seite.
   ```

3. Fertig. Übersicht und Sidebar erkennen die Datei selbst. Ohne `sidebar.order`
   wird alphabetisch nach Dateiname sortiert.

Interne Links enthalten den Basispfad, zum Beispiel
`/famtrace/handbuch/gedcom/import/`.

## Bilder

Bildschirmfotos liegen in `src/assets/shots/`. Ein Bild wird ersetzt, indem die
neue Datei denselben Namen bekommt (Seitenverhältnis etwa 16:10). In
Handbuchseiten werden sie relativ eingebunden:

```markdown
![Personenansicht](../../../../assets/shots/person.png)
```

Nur Aufnahmen mit erfundenen Beispieldaten verwenden, das Repository ist
öffentlich.

## Veröffentlichung

[`.github/workflows/website.yml`](../.github/workflows/website.yml) baut die
Seite bei jedem Pull Request, der `website/` berührt, und veröffentlicht sie bei
einem Push auf `main` oder per Hand (Actions, „Website“, „Run workflow“ auf
`main`). Einmalig muss im Repository unter Settings, Pages als Quelle
„GitHub Actions“ gewählt sein.

Vor der öffentlichen Bekanntmachung fehlen noch Impressum und
Datenschutzerklärung. Die Stelle dafür ist in der Fußzeile von
`src/pages/index.astro` vorgemerkt.
