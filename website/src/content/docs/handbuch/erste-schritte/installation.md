---
title: Installation
description: So lädst du Famtrace herunter, installierst es und legst dein erstes Projekt an.
sidebar:
  order: 1
---

## Was brauche ich für Famtrace?

- Einen Computer mit Windows 10 oder Windows 11 (64 Bit).
- Microsoft Edge WebView2. Das ist ein Baustein von Windows, mit dem Famtrace seine Fenster anzeigt. Bei Windows 11 ist er schon vorhanden. Fehlt er, lädt das Installationsprogramm ihn nach.
- Eine Internetverbindung zum Herunterladen.

## Famtrace herunterladen

1. Öffne im Internetbrowser die Seite [github.com/famtrace/famtrace/releases/latest](https://github.com/famtrace/famtrace/releases/latest).
2. Lade die Datei herunter, deren Name mit `Famtrace_` beginnt und auf `_x64-setup.exe` endet. Dazwischen steht die Versionsnummer.

## Famtrace installieren

1. Starte die heruntergeladene Datei mit einem Doppelklick.
2. Erscheint die Meldung „Der Computer wurde durch Windows geschützt“, klicke auf **Weitere Informationen** und dann auf **Trotzdem ausführen**.
3. Folge den Schritten des Installationsprogramms. Du brauchst dafür keine Administratorrechte.

:::note[Warum warnt Windows?]
Die Meldung kommt vom Windows-Schutz SmartScreen. Er warnt, weil das Installationsprogramm noch keine digitale Signatur hat. Lade die Datei deshalb nur von der oben genannten Seite herunter.
:::

:::caution[Beta-Version]
Famtrace ist noch in der Entwicklung, und Fehler sind zu erwarten. Sichere deine Daten, bevor du sie importierst oder viel änderst. Das kann zum Beispiel eine GEDCOM-Datei aus deinem bisherigen Programm sein. GEDCOM ist das übliche Austauschformat für Stammbaumdaten.
:::

## Der erste Start: Wie lege ich ein Projekt an?

Ein Projekt ist deine Sammlung von Personen, Familien, Ereignissen und Quellen. Auf dem Startbildschirm hast du vier Möglichkeiten:

- **Neues Projekt**: Du beginnst mit einem leeren Projekt.
- **Projekt öffnen…**: Du öffnest ein vorhandenes Projekt. Projektdateien enden auf `.famtrace`.
- **GEDCOM-Datei importieren…**: Du legst ein neues Projekt an und übernimmst Daten aus einer GEDCOM-Datei. Die Schritte stehen unter [GEDCOM-Datei importieren](/famtrace/handbuch/gedcom/import/).
- **Sicherung wiederherstellen…**: Du legst aus einer [Sicherung](/famtrace/handbuch/einstellungen/sicherung/) ein neues Projekt an.

Für ein neues Projekt gehst du so vor:

1. Klicke auf **Neues Projekt**.
2. Wähle im Speicherfenster einen Ort und gib einen Namen ein.
3. Speichere. Famtrace öffnet das neue Projekt.

Später findest du deine Projekte auf dem Startbildschirm unter **Zuletzt geöffnet**.

## Wo wird mein Projekt gespeichert?

Famtrace legt für jedes neue Projekt einen eigenen Ordner an. Wählst du zum Beispiel den Namen „Familie Weber“, sieht das so aus:

- Ordner `Familie Weber`
  - Datei `Familie Weber.famtrace`: dein Projekt
  - Ordner `imports`: aufbewahrte GEDCOM-Dateien aus Importen
  - Ordner `backups`: Kopien, die Famtrace vor dem Umstellen auf eine neue Version anlegt
  - Ordner `media`: Bilder und Dokumente aus einer wiederhergestellten Sicherung, falls welche nötig waren

Gibt es schon einen Ordner mit diesem Namen, in dem etwas liegt, wähle einen anderen Namen.

:::tip[Projekt sichern]
Famtrace sichert dein Projekt anfangs täglich selbst, aber ohne Bilder und Dokumente und in deine Dokumente auf demselben Computer. Wähle am besten einen Ordner auf einem anderen Laufwerk und sichere ab und zu mit Medien. Wie das geht, steht unter [Sicherung](/famtrace/handbuch/einstellungen/sicherung/).
:::

Auf dem Startbildschirm gibt es bei jedem Projekt zwei Befehle. **Nur aus Famtrace entfernen** nimmt das Projekt nur aus der Liste. **Von Festplatte löschen** löscht deine Projektdaten endgültig. Deine [Sicherungen](/famtrace/handbuch/einstellungen/sicherung/) bleiben erhalten.

## Wie bekomme ich Updates?

Famtrace sucht beim Start selbst nach neuen Versionen, höchstens einmal am Tag. Installiert wird nur, wenn du es bestätigst.

1. Erscheint **Update verfügbar**, kannst du dir die Änderungen ansehen.
2. Klicke auf **Installieren und neu starten** oder auf **Später**.

Du kannst auch selbst suchen. Öffne **Einstellungen**, dann **Updates**, und klicke auf **Nach Updates suchen**. Dort kannst du auch **Beim Start nach Updates suchen** ausschalten.

## Funktioniert Famtrace ohne Internet?

Ja. Deine Daten liegen auf deinem Computer. Du brauchst kein Konto und keine Cloud.

Internet brauchst du nur für:

- das Herunterladen von Famtrace und gegebenenfalls von WebView2,
- die Suche nach Updates und deren Download,
- die Ortssuche im GOV (Geschichtliches Orts-Verzeichnis),
- Karten,
- die Vorschau von Weblinks.
