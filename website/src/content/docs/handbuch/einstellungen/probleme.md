---
title: Hilfe bei Problemen
description: Lösungen nach Fehlerbild, vom Projekt, das sich nicht öffnet, bis zu falschen Umlauten.
sidebar:
  order: 6
---

## Projekt lässt sich nicht öffnen

Erscheint **Projekt konnte nicht geöffnet werden**, lies die Meldung.

- Die Meldung nennt eine **Sicherungskopie**: Vor dem Umstellen auf eine neue Version ließ sich keine Kopie anlegen. Prüfe, ob auf dem Laufwerk genug Platz ist und ob du in den Projektordner schreiben darfst.
- Die Meldung nennt einen unerwarteten Fehler: Klappe **Technische Details** auf und klicke auf **Details kopieren**. Bewahre den Text zusammen mit dem Protokoll auf.

Erscheint nach dem Öffnen **Datenbankprüfung fehlgeschlagen**, ändere nichts. Schließe Famtrace und kopiere zuerst den ganzen Projektordner an einen sicheren Ort. Hast du eine [Sicherung](/famtrace/handbuch/einstellungen/sicherung/), stelle sie auf dem Startbildschirm als neues Projekt wieder her.

## Daten aus Versehen geändert oder gelöscht

Manche Schritte haben einen eigenen Weg zurück, etwa der [Import](#import-zurücknehmen) oder [Bereinigen](/famtrace/handbuch/datenqualitaet/bereinigen/). Sonst [stelle eine Sicherung wieder her](/famtrace/handbuch/einstellungen/sicherung/). Meldet Famtrace, dass die automatische Sicherung fehlgeschlagen ist, hilft dieselbe Seite.

## Projekt fehlt unter „Zuletzt geöffnet“

Wurde die Datei verschoben oder umbenannt, verschwindet sie aus der Liste. Klicke auf **Projekt öffnen…** und suche die Datei mit der Endung `.famtrace`. Die Liste merkt sich höchstens zehn Projekte.

## Meldung: Projekt braucht eine neuere Version

Das Projekt wurde mit einem neueren Famtrace bearbeitet. Die Datei wurde nicht verändert.

1. Öffne auf dem Startbildschirm **Einstellungen**, dann **Updates**.
2. [Installiere das Update](/famtrace/handbuch/einstellungen/updates/).
3. Öffne das Projekt noch einmal.

## Projekt ist schreibgeschützt, Knöpfe fehlen

Oben steht ein Hinweis mit **Schreibgeschützt**. Das Projekt hat mehr als 250 Personen und Famtrace läuft ohne gültige Lizenz. Trage einen Schlüssel ein, siehe [Lizenz](/famtrace/handbuch/einstellungen/lizenz/).

Hattest du schon eine Lizenz, sieh unter **Einstellungen**, **Lizenz** nach. Vielleicht steht dort **Verlängerung nötig**.

## Umlaute werden falsch angezeigt

Dann wurde beim Import der falsche Zeichensatz verwendet. Er legt fest, wie die Buchstaben der Datei gelesen werden.

1. [Nimm den Import zurück](#import-zurücknehmen).
2. Importiere die Datei erneut.
3. Ändere im Schritt **Datei** den **Zeichensatz**, bis die Vorschau stimmt.

Sind nur wenige Stellen falsch, korrigiere sie unter [Bereinigen](/famtrace/handbuch/datenqualitaet/bereinigen/) mit **Suchen und Ersetzen**.

## Medien werden nicht gefunden (Bilder fehlen)

Famtrace kopiert Bilder und Dokumente nicht, sondern merkt sich, wo sie liegen. Wurden sie verschoben, findet Famtrace sie nicht.

1. Klicke in der Seitenleiste auf **Medien**.
2. Wähle den Filter **Nicht gefunden**. Er erscheint nur, wenn Dateien fehlen.
3. Klicke auf **Medienordner festlegen…**.
4. Wähle den Ordner, in dem die Dateien jetzt liegen. Bei mehreren Gruppen wählst du je einen Ordner mit **Ordner wählen…** und klickst auf **Dateien suchen**.

Famtrace durchsucht auch die Unterordner. In schreibgeschützten Projekten fehlt der Knopf.

## Windows warnt beim Installieren (SmartScreen)

Bei „Der Computer wurde durch Windows geschützt“ lies den Abschnitt zum Installieren unter [Installation](/famtrace/handbuch/erste-schritte/installation/).

## Import zurücknehmen

Famtrace kann den letzten Import rückgängig machen.

1. Klicke oben links auf den Projektnamen und dann auf **GEDCOM-Import**.
2. Klicke unter **Letzter Import** auf **Zurücknehmen** und bestätige.

:::caution[Spätere Änderungen gehen verloren]
Famtrace stellt den Stand vor dem Import wieder her. Alles, was du seitdem geändert hast, ist dann weg.
:::

Für einen älteren Import gibt es unter **Frühere Importe** den Knopf **Entfernen**. Er löscht die Datensätze, die dieser Import neu angelegt hat, samt späterer Bearbeitungen daran. Lies die Sicherheitsabfrage genau.

Ist das Projekt schreibgeschützt, fehlt **Zurücknehmen**. Hast du gerade erst in ein neues Projekt importiert, lege stattdessen ein weiteres neues Projekt an und importiere dort.

## Protokoll finden (Log-Ordner)

Das Protokoll hält Abläufe und Fehlermeldungen fest, aber keine Inhalte deines Projekts.

1. Öffne **Einstellungen**, dann **Updates**.
2. Klicke unter **Protokoll** auf **Log-Ordner öffnen**.

Die wichtigste Datei heißt `famtrace.log`. Protokolle von Importen und Dublettenprüfungen liegen im Unterordner `runs`.
