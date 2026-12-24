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

## Handbuch: Quelle ist das App-Repo

Die Handbuchseiten (`src/content/docs/handbuch/`), ihre Bilder
(`src/assets/handbook/`), die Gliederung (`src/data/handbook.ts`) und
`src/data/release.json` kommen bei jedem Release aus dem App-Repo und werden
überschrieben. Änderungen gehören deshalb dorthin. Eine eilige Korrektur hier
muss auch dort nachgezogen werden, sonst geht sie beim nächsten Release
verloren.

Neue Handbuchseiten werden ebenfalls im App-Repo angelegt. Interne Links
enthalten den Basispfad, zum Beispiel `/famtrace/handbuch/gedcom/import/`.

## Bilder

Die Bildschirmfotos der Produktseite liegen in `src/assets/shots/`, die des
Handbuchs in `src/assets/handbook/` (aus dem App-Repo, siehe oben). Ein Bild
wird ersetzt, indem die neue Datei denselben Namen bekommt (Seitenverhältnis
etwa 16:10).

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
