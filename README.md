<p align="center">
  <img src="docs/logo.svg" alt="Famtrace" width="96">
</p>

<h1 align="center">Famtrace</h1>

<p align="center">
  Ahnenforschung auf dem eigenen Rechner – schnell, offline und nach GEDCOM-Standard.<br>
  <em>Genealogy on your own computer – fast, offline and built on GEDCOM.</em>
</p>

<p align="center">
  <a href="https://github.com/famtrace/famtrace/releases/latest"><b>⬇ Download</b></a>
  ·
  <a href="#english">English</a>
</p>

![Famtrace: Personenansicht mit Lebenslauf](docs/screenshots/person-hell.png)

> [!WARNING]
> **Beta-Version.** Famtrace befindet sich noch in der Entwicklung, und Fehler sind zu erwarten. Legen Sie vor dem Import und vor größeren Änderungen eine Sicherung Ihrer Daten an, zum Beispiel eine GEDCOM-Datei aus Ihrem bisherigen Programm.

## Was ist Famtrace?

Famtrace verwaltet Personen, Familien, Ereignisse, Orte, Quellen und Medien in
einer einzigen Projektdatei auf Ihrem Rechner. Kein Konto, keine Cloud, kein
Abo: Ihre Daten gehören Ihnen und bleiben bei Ihnen. Famtrace ist auf große
Bestände ausgelegt und bleibt auch mit Hunderttausenden Personen flüssig.

## Funktionen

**Erfassen und ansehen**
- Personen, Familien, Ereignisse, Merkmale, Quellen, Orte und Medien (auch Weblinks mit Vorschau)
- Lebenslauf als Zeitstrahl, Familienansicht, Ahnentafel, Stammbaum und Fächer
- Julianische, hebräische und französische Revolutionsdaten; Datumseingabe auch als „um 1650“, „vor 1700“, „zwischen 1820 und 1825“
- Register für Namen, Orte und Rollen; Orte mit Koordinaten aus dem GOV und Kartenansicht
- Eigene Felder und eigene Ereignisarten

![Stammbaum](docs/screenshots/stammbaum.png)

**GEDCOM ohne Datenverlust**
- Import von GEDCOM 5.5.1 und 7.0 – auch aus Legacy, RootsMagic, Family Tree Maker, MyHeritage, Ancestry, Gramps, webtrees und Ahnenblatt
- Import-Assistent in vier Schritten: Datei, Prüfen, Abgleichen, Übernehmen. Fehler in der Datei (unlesbare Daten, kaputte Umlaute, fehlende Verweise) werden vor dem Import gezeigt und lassen sich korrigieren
- Aktualisierte Dateien erneut importieren und jede Änderung vorher prüfen
- Export für ein gewähltes Zielprogramm, inklusive der programmspezifischen Felder

![Import-Assistent: Abgleich mit vorhandenen Daten](docs/screenshots/import-abgleich.png)

**Datenqualität**
- Berichte zu unmöglichen Daten, Widersprüchen in Familien und Kreisbeziehungen
- Dubletten finden (Kölner Phonetik, Beider-Morse) und Personen zusammenführen – mit Rücknahme
- „Bereinigen“: Suchen und Ersetzen sowie Schreibweisen vereinheitlichen über das ganze Projekt, jeder Lauf rücknehmbar

![Berichte](docs/screenshots/berichte.png)

**Komfort**
- Oberfläche in sieben Sprachen: Deutsch und Englisch, dazu als Beta Französisch, Spanisch, Italienisch und Portugiesisch (Portugal und Brasilien)
- Helles und dunkles Design, drei Akzentfarben
- Updates direkt in der App: Famtrace sucht höchstens einmal am Tag und installiert erst nach Ihrer Bestätigung

![Dunkles Design](docs/screenshots/person-dunkel.png)

## Download und Installation

1. Unter [Releases](https://github.com/famtrace/famtrace/releases/latest) die Datei `Famtrace_<Version>_x64-setup.exe` herunterladen.
2. Ausführen. Die Installation braucht keine Administratorrechte.
3. Windows SmartScreen kann beim ersten Start warnen („Der Computer wurde durch Windows geschützt“), weil der Installer noch nicht code-signiert ist: **Weitere Informationen → Trotzdem ausführen**.

Spätere Versionen bietet Famtrace selbst an (Einstellungen › Updates).

### Mac und Linux

Ab der Version nach 0.13.0 gibt es Famtrace auch für Mac und Linux. Die Dateien liegen ebenfalls unter [Releases](https://github.com/famtrace/famtrace/releases/latest).

- Mac mit Apple-Chip oder Intel: `Famtrace_<Version>_universal.dmg`. Auf Intel-Macs ist Famtrace noch nicht getestet.
- Linux 64 Bit (x86), ab etwa Ubuntu 22.04 oder Debian 12:
  - `Famtrace_<Version>_amd64.deb` für Ubuntu und Debian
  - `Famtrace-<Version>-1.x86_64.rpm` für Fedora und openSUSE
  - `Famtrace_<Version>_amd64.AppImage` für andere

Famtrace ist nicht bei Apple beglaubigt, deshalb blockiert macOS den ersten Start. Sie erlauben ihn unter Systemeinstellungen, Datenschutz & Sicherheit mit „Dennoch öffnen“.

![Startbildschirm](docs/screenshots/start.png)

### Systemvoraussetzungen

- Windows 10 oder 11, 64 Bit
- Microsoft Edge WebView2 (bei Windows 11 vorinstalliert; fehlt sie, lädt der Installer sie nach)
- Für GOV-Ortssuche, Karten, Link-Vorschauen und Update-Prüfung: Internetverbindung. Alles andere läuft offline.

## Lizenz

| | Frei | Lizenz |
|---|---|---|
| Projekte bis 250 Personen | ✔ voll nutzbar | ✔ |
| Größere Projekte importieren, ansehen, durchsuchen, Berichte, Export | ✔ | ✔ |
| Größere Projekte bearbeiten | – (schreibgeschützt) | ✔ |
| Updates | ✔ | ✔ |
| Laufzeit | unbegrenzt | 1 Jahr ab Kauf, danach wie die freie Version |

- Einmalige Zahlung, keine automatische Verlängerung, keine Online-Aktivierung.
- Eine Lizenz gilt für 1, 3 oder 5 Rechner. Die Geräte-ID jedes Rechners steht in Famtrace unter Einstellungen › Lizenz.
- Ihre Daten werden nie gesperrt: Lesen und GEDCOM-Export gehen immer, auch ohne Lizenz.
- Der Schlüssel (`FT2-…`) wird unter Einstellungen › Lizenz eingetragen und wirkt sofort.

Lizenz erwerben: _folgt_

## Feedback

Kontaktweg für Fehlerberichte und Wünsche: _folgt_

---

<a id="english"></a>

## English

> [!WARNING]
> **Beta software.** Famtrace is still in development and you should expect bugs. Keep a backup of your data, such as a GEDCOM export from your current program, before importing or making larger changes.

Famtrace is a local genealogy application for Windows (Mac and Linux from the
version after 0.13.0). People, families,
events, places, sources and media live in a single project file on your own
computer – no account, no cloud, no subscription. It handles large trees
with hundreds of thousands of people.

**Highlights**
- Life story timeline, family view, pedigree, family tree and fan chart
- GEDCOM 5.5.1 and 7.0 import from Legacy, RootsMagic, Family Tree Maker, MyHeritage, Ancestry, Gramps, webtrees and more; a four-step import wizard that checks the file and lets you review every change before it is applied
- Export tailored to the target program
- Data quality reports, duplicate detection with undoable merges, project-wide search & replace
- Julian, Hebrew and French Republican calendars
- UI in German and English, plus French, Spanish, Italian and Portuguese (Portugal and Brazil) as beta, light and dark theme, in-app updates (checked at most once a day, installed only after you confirm)

**Install:** download `Famtrace_<version>_x64-setup.exe` from
[Releases](https://github.com/famtrace/famtrace/releases/latest) and
run it (no admin rights needed). Windows SmartScreen may warn because the
installer is not code-signed yet: *More info → Run anyway*.
Requires Windows 10/11 (64-bit) and Microsoft Edge WebView2 (installed
automatically if missing).

**Mac and Linux:** available from the version after 0.13.0, on the same
[Releases](https://github.com/famtrace/famtrace/releases/latest) page.

- Mac with Apple silicon or Intel: `Famtrace_<version>_universal.dmg`. Not yet tested on Intel Macs.
- Linux 64-bit (x86), roughly Ubuntu 22.04 or Debian 12 and later:
  - `Famtrace_<version>_amd64.deb` for Ubuntu and Debian
  - `Famtrace-<version>-1.x86_64.rpm` for Fedora and openSUSE
  - `Famtrace_<version>_amd64.AppImage` for others

The Mac app is not notarized by Apple, so macOS blocks the first start. Allow it
under *System Settings → Privacy & Security → Open Anyway*.

**License:** free for projects up to 250 people. Larger projects can be
imported, viewed, searched, reported on and exported for free; editing them
needs a license. A license is valid for one year, does not renew itself, covers
1, 3 or 5 computers and works offline. After that year Famtrace continues as the
free version, and your data is never locked.

---

<sub>Dieses Repository enthält nur Installer und Update-Daten. / This repository only contains installers and update metadata.</sub>
