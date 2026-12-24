---
title: Sicherung
description: So sicherst du dein Projekt von Hand oder automatisch und stellst einen früheren Stand wieder her.
sidebar:
  order: 2
---

Eine Sicherung ist eine Kopie deines Projekts in einer einzigen Datei mit der Endung `.famtrace-backup`. Du findest alles dazu auf der Seite **Sicherung**. Um sie zu öffnen, klicke oben links auf den Projektnamen und dann auf **Sicherung**. Sichern und Wiederherstellen geht auch in einem [schreibgeschützten Projekt](/famtrace/handbuch/einstellungen/lizenz/).

![Seite Sicherung mit den Bereichen Neue Sicherung, Automatik und Ordner und Vorhandene Sicherungen](../../../../assets/handbook/sicherung.png)

## Was steckt in einer Sicherung?

- Dein Projekt mit allen Personen, Familien, Ereignissen und Quellen.
- Die GEDCOM-Dateien, die Famtrace aus deinen Importen aufbewahrt.
- Auf Wunsch die verknüpften Bilder und Dokumente.

Programmeinstellungen und Lizenz gehören nicht dazu.

## Jetzt von Hand sichern

1. Klicke oben links auf den Projektnamen und dann auf **Sicherung**.
2. Schalte bei Bedarf **Verknüpfte Mediendateien mitsichern** ein. Darunter stehen Anzahl und Größe der Dateien und ob welche fehlen. Fehlende Dateien können nicht mitgesichert werden. Der Schalter erscheint nur, wenn dein Projekt Dateien verknüpft.
3. Klicke auf **Jetzt sichern**.

Am Ende steht **Gesichert als** mit dem Dateinamen. **Im Ordner anzeigen** öffnet den Ordner. Während die Sicherung läuft, kannst du sie mit **Abbrechen** stoppen.

## Automatisch sichern: täglich oder wöchentlich

Unter **Automatik und Ordner** wählst du bei **Automatisch sichern** zwischen **Aus**, **Täglich** und **Wöchentlich**. Vorgewählt ist **Täglich**.

Die automatische Sicherung läuft kurz nach dem Öffnen eines Projekts. Sie entsteht nur, wenn die letzte lange genug her ist und sich das Projekt seitdem geändert hat. Lässt du Famtrace tagelang offen, kommt dabei keine weitere dazu.

:::caution[Ohne Bilder und Dokumente]
Automatische Sicherungen enthalten keine Mediendateien. Sichere von Hand mit Medien, wenn du neue Bilder oder Dokumente hinzugefügt hast.
:::

Bei **Automatische Sicherungen behalten** wählst du 5, 10, 20 oder 50. Vorgewählt ist 10. Ältere automatische Sicherungen werden gelöscht. Manuelle Sicherungen löscht Famtrace nicht.

## Wo liegen die Sicherungen? Ordner wählen

Anfangs liegen sie in deinen Dokumenten im Ordner `Famtrace Backups`. Gibt es auf deinem Rechner keinen Dokumente-Ordner, weist dich die Seite darauf hin, dass du zuerst einen Ordner wählen musst.

1. Klicke auf **Ordner wählen…**.
2. Wähle den neuen Ordner. Am sichersten ist ein anderes Laufwerk oder ein Cloud-Ordner.

Mit **Standardordner** kehrst du zum ursprünglichen Ordner zurück. Ordner und Automatik gelten für alle Projekte. Bereits vorhandene Sicherungen werden nicht verschoben.

## Automatische Sicherung ist fehlgeschlagen

Dann erscheint oben links am Projektnamen ein Warnzeichen, ebenso im Menü bei **Sicherung**. Auf der Seite steht der Grund. Meist ist der Ordner nicht erreichbar, etwa weil ein USB-Laufwerk nicht angeschlossen ist. Schließe das Laufwerk an oder wähle einen anderen Ordner. Sichere danach mit **Jetzt sichern**.

## Sicherung im geöffneten Projekt wiederherstellen

Unter **Vorhandene Sicherungen** stehen die Sicherungen dieses Projekts aus dem gewählten Ordner. Du siehst Datum, Art, Zahl der Personen und Größe.

1. Zeige mit der Maus auf die gewünschte Sicherung und klicke auf **Wiederherstellen**. Liegt die Datei anderswo, klicke auf **Andere Datei wiederherstellen…**.
2. Lies die Rückfrage und bestätige mit **Wiederherstellen**.

:::caution[Der aktuelle Stand wird ersetzt]
Alles, was du seit dieser Sicherung geändert hast, ist danach nicht mehr im Projekt. Prüfe Projektname und Datum in der Rückfrage.
:::

Famtrace sichert vorher den aktuellen Stand, ohne Mediendateien. Er steht in der Liste als **Vor dem Wiederherstellen**. Die letzten drei solchen Sicherungen bleiben erhalten. Willst du zurück, stellst du diese wieder her. Gelingt das Sichern vorher nicht, wird nichts verändert.

Nach dem Wiederherstellen lässt sich ein früherer [GEDCOM-Import](/famtrace/handbuch/gedcom/erneut-importieren/) nicht mehr mit **Zurücknehmen** rückgängig machen.

## Sicherung als neues Projekt öffnen, zum Beispiel auf einem neuen Rechner

1. Lege die Sicherungsdatei auf den Rechner oder auf ein angeschlossenes Laufwerk.
2. Klicke auf dem Startbildschirm auf **Sicherung wiederherstellen…**.
3. Wähle die Datei.
4. Wähle Ort und Namen für das neue Projekt und speichere.

Famtrace legt das Projekt an und öffnet es. Ein vorhandenes Projekt wird dabei nicht überschrieben.

## Bilder und Dokumente nach dem Wiederherstellen

Liegt eine Datei noch an ihrem alten Platz, benutzt Famtrace sie weiter. Fehlt sie dort und steckt sie in der Sicherung, legt Famtrace sie im Ordner `media` beim Projekt ab. Dateien, die nicht in der Sicherung sind, suchst du mit [Medienordner festlegen](/famtrace/handbuch/quellen/medien/).

## Eine Sicherung löschen

Zeige mit der Maus auf die Sicherung, klicke auf das Papierkorb-Symbol und bestätige. Die Datei wird endgültig entfernt.

## Meldung: Sicherung stammt von einer neueren Version

[Installiere zuerst das Update](/famtrace/handbuch/einstellungen/updates/) und stelle die Sicherung dann noch einmal wieder her.
