---
title: Installation
description: So laden Sie Famtrace herunter, installieren es und legen Ihr erstes Projekt an.
sidebar:
  order: 1
---

## Was brauche ich für Famtrace?

- Einen Computer mit Windows 10 oder Windows 11 (64 Bit), einen Mac oder einen Computer mit Linux (64 Bit, x86). Bei Linux brauchen Sie einen Stand von etwa 2022 oder neuer, zum Beispiel Ubuntu 22.04 oder Debian 12.
- Unter Windows: Microsoft Edge WebView2. Das ist ein Baustein von Windows, mit dem Famtrace seine Fenster anzeigt. Bei Windows 11 ist er schon vorhanden. Fehlt er, lädt das Installationsprogramm ihn nach.
- Eine Internetverbindung zum Herunterladen.

## Famtrace herunterladen

1. Öffnen Sie im Internetbrowser die Seite [github.com/famtrace/famtrace/releases/latest](https://github.com/famtrace/famtrace/releases/latest).
2. Laden Sie die Datei für Ihr System herunter. Der Name beginnt mit `Famtrace`, danach steht die Versionsnummer.

| System | Ende des Dateinamens |
| --- | --- |
| Windows | `_x64-setup.exe` |
| Mac (Apple-Chip und Intel) | `_universal.dmg` |
| Ubuntu, Debian, Linux Mint | `_amd64.deb` |
| Fedora, openSUSE | `.x86_64.rpm` |
| Andere Linux-Systeme | `_amd64.AppImage` |

## Famtrace unter Windows installieren

1. Starten Sie die heruntergeladene Datei mit einem Doppelklick.
2. Erscheint die Meldung „Der Computer wurde durch Windows geschützt“, klicken Sie auf **Weitere Informationen** und dann auf **Trotzdem ausführen**.
3. Folgen Sie den Schritten des Installationsprogramms. Sie brauchen dafür keine Administratorrechte.

:::note[Warum warnt Windows?]
Die Meldung kommt vom Windows-Schutz SmartScreen. Er warnt, weil das Installationsprogramm noch keine digitale Signatur hat. Laden Sie die Datei deshalb nur von der oben genannten Seite herunter.
:::

## Famtrace auf dem Mac installieren

1. Öffnen Sie die heruntergeladene Datei mit einem Doppelklick.
2. Ziehen Sie **Famtrace** in den Ordner **Programme**.
3. Starten Sie Famtrace aus dem Ordner **Programme**. Beim ersten Mal blockiert der Mac den Start. Schließen Sie die Meldung, ohne Famtrace in den Papierkorb zu legen.
4. Öffnen Sie die **Systemeinstellungen**, dann **Datenschutz & Sicherheit**. Klicken Sie weiter unten bei Famtrace auf **Dennoch öffnen** und bestätigen Sie mit Ihrem Passwort.

Danach startet Famtrace wie jedes andere Programm.

:::note[Warum blockiert der Mac den ersten Start?]
Famtrace ist nicht bei Apple beglaubigt. Laden Sie die Datei deshalb nur von der oben genannten Seite herunter.
:::

## Famtrace unter Linux installieren

Mit der Datei `.deb` oder `.rpm`:

1. Öffnen Sie die heruntergeladene Datei mit einem Doppelklick. Die Paketverwaltung Ihres Systems zeigt Famtrace an.
2. Klicken Sie auf **Installieren** und geben Sie Ihr Passwort ein.

Die Datei `.AppImage` läuft ohne Installation:

1. Öffnen Sie die Eigenschaften der Datei und erlauben Sie, sie als Programm auszuführen.
2. Starten Sie die Datei mit einem Doppelklick.

:::caution[Beta-Version]
Famtrace ist noch in der Entwicklung, und Fehler sind zu erwarten. Sichern Sie Ihre Daten, bevor Sie Daten importieren oder viel ändern. Das kann zum Beispiel eine GEDCOM-Datei aus Ihrem bisherigen Programm sein. GEDCOM ist das übliche Austauschformat für Stammbaumdaten.
:::

## Der erste Start: Wie lege ich ein Projekt an?

Ein Projekt ist Ihre Sammlung von Personen, Familien, Ereignissen und Quellen. Auf dem Startbildschirm haben Sie vier Möglichkeiten:

- **Neues Projekt**: Sie beginnen mit einem leeren Projekt.
- **Projekt öffnen…**: Sie öffnen ein vorhandenes Projekt. Projektdateien enden auf `.famtrace`.
- **GEDCOM-Datei importieren…**: Sie legen ein neues Projekt an und übernehmen Daten aus einer GEDCOM-Datei. Die Schritte stehen unter [GEDCOM-Datei importieren](/famtrace/handbuch/gedcom/import/).
- **Sicherung wiederherstellen…**: Sie legen aus einer [Sicherung](/famtrace/handbuch/einstellungen/sicherung/) ein neues Projekt an.

Für ein neues Projekt gehen Sie so vor:

1. Klicken Sie auf **Neues Projekt**.
2. Wählen Sie im Speicherfenster einen Ort und geben Sie einen Namen ein.
3. Speichern Sie. Famtrace öffnet das neue Projekt.

Später finden Sie Ihre Projekte auf dem Startbildschirm unter **Zuletzt geöffnet**.

## Wo wird mein Projekt gespeichert?

Famtrace legt für jedes neue Projekt einen eigenen Ordner an. Wählen Sie zum Beispiel den Namen „Familie Weber“, sieht das so aus:

- Ordner `Familie Weber`
  - Datei `Familie Weber.famtrace`: Ihr Projekt
  - Ordner `imports`: aufbewahrte GEDCOM-Dateien aus Importen
  - Ordner `backups`: Kopien, die Famtrace vor dem Umstellen auf eine neue Version anlegt
  - Ordner `media`: Bilder und Dokumente aus einer wiederhergestellten Sicherung, falls welche nötig waren

Gibt es schon einen Ordner mit diesem Namen, in dem etwas liegt, wählen Sie einen anderen Namen.

:::tip[Projekt sichern]
Famtrace sichert Ihr Projekt anfangs täglich selbst, aber ohne Bilder und Dokumente und in Ihre Dokumente auf demselben Computer. Wählen Sie am besten einen Ordner auf einem anderen Laufwerk und sichern Sie ab und zu mit Medien. Wie das geht, steht unter [Sicherung](/famtrace/handbuch/einstellungen/sicherung/).
:::

Auf dem Startbildschirm gibt es bei jedem Projekt zwei Befehle. **Nur aus Famtrace entfernen** nimmt das Projekt nur aus der Liste. **Von Festplatte löschen** löscht Ihre Projektdaten endgültig. Ihre [Sicherungen](/famtrace/handbuch/einstellungen/sicherung/) bleiben erhalten.

## Wie bekomme ich Updates?

Famtrace sucht beim Start selbst nach neuen Versionen, höchstens einmal am Tag. Installiert wird nur, wenn Sie es bestätigen.

1. Erscheint **Update verfügbar**, können Sie sich die Änderungen ansehen.
2. Klicken Sie auf **Installieren und neu starten** oder auf **Später**.

Sie können auch selbst suchen. Öffnen Sie **Einstellungen**, dann **Updates**, und klicken Sie auf **Nach Updates suchen**. Dort können Sie auch **Beim Start nach Updates suchen** ausschalten.

## Funktioniert Famtrace ohne Internet?

Ja. Ihre Daten liegen auf Ihrem Computer. Sie brauchen kein Konto und keine Cloud.

Internet brauchen Sie nur für:

- das Herunterladen von Famtrace und gegebenenfalls von WebView2,
- die Suche nach Updates und deren Download,
- die Ortssuche im GOV (Geschichtliches Orts-Verzeichnis),
- Karten,
- die Vorschau von Weblinks.
