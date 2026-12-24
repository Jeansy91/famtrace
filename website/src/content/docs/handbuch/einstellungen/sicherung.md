---
title: Sicherung
description: So sichern Sie Ihr Projekt von Hand oder automatisch und stellen einen früheren Stand wieder her.
sidebar:
  order: 2
---

Eine Sicherung ist eine Kopie Ihres Projekts in einer einzigen Datei mit der Endung `.famtrace-backup`. Sie finden alles dazu auf der Seite **Sicherung**. Um sie zu öffnen, klicken Sie oben links auf den Projektnamen und dann auf **Sicherung**. Sichern und Wiederherstellen geht auch in einem [schreibgeschützten Projekt](/famtrace/handbuch/einstellungen/lizenz/).

![Seite Sicherung mit den Bereichen Neue Sicherung, Automatik und Ordner und Vorhandene Sicherungen](../../../../assets/handbook/sicherung.png)

## Was steckt in einer Sicherung?

- Ihr Projekt mit allen Personen, Familien, Ereignissen und Quellen.
- Die GEDCOM-Dateien, die Famtrace aus Ihren Importen aufbewahrt.
- Auf Wunsch die verknüpften Bilder und Dokumente.

Programmeinstellungen und Lizenz gehören nicht dazu.

## Jetzt von Hand sichern

1. Klicken Sie oben links auf den Projektnamen und dann auf **Sicherung**.
2. Schalten Sie bei Bedarf **Verknüpfte Mediendateien mitsichern** ein. Darunter stehen Anzahl und Größe der Dateien und ob welche fehlen. Fehlende Dateien können nicht mitgesichert werden. Der Schalter erscheint nur, wenn Ihr Projekt Dateien verknüpft.
3. Klicken Sie auf **Jetzt sichern**.

Am Ende steht **Gesichert als** mit dem Dateinamen. **Im Ordner anzeigen** öffnet den Ordner. Während die Sicherung läuft, können Sie diese mit **Abbrechen** stoppen.

## Automatisch sichern: täglich oder wöchentlich

Unter **Automatik und Ordner** wählen Sie bei **Automatisch sichern** zwischen **Aus**, **Täglich** und **Wöchentlich**. Vorgewählt ist **Täglich**.

Die automatische Sicherung läuft kurz nach dem Öffnen eines Projekts. Sie entsteht nur, wenn die letzte lange genug her ist und sich das Projekt seitdem geändert hat. Lassen Sie Famtrace tagelang offen, kommt dabei keine weitere dazu.

:::caution[Ohne Bilder und Dokumente]
Automatische Sicherungen enthalten keine Mediendateien. Sichern Sie von Hand mit Medien, wenn Sie neue Bilder oder Dokumente hinzugefügt haben.
:::

Bei **Automatische Sicherungen behalten** wählen Sie 5, 10, 20 oder 50. Vorgewählt ist 10. Ältere automatische Sicherungen werden gelöscht. Manuelle Sicherungen löscht Famtrace nicht.

## Wo liegen die Sicherungen? Ordner wählen

Anfangs liegen sie in Ihren Dokumenten im Ordner `Famtrace Backups`. Gibt es auf Ihrem Rechner keinen Dokumente-Ordner, weist Sie die Seite darauf hin, dass Sie zuerst einen Ordner wählen müssen.

1. Klicken Sie auf **Ordner wählen…**.
2. Wählen Sie den neuen Ordner. Am sichersten ist ein anderes Laufwerk oder ein Cloud-Ordner.

Mit **Standardordner** kehren Sie zum ursprünglichen Ordner zurück. Ordner und Automatik gelten für alle Projekte. Bereits vorhandene Sicherungen werden nicht verschoben.

## Automatische Sicherung ist fehlgeschlagen

Dann erscheint oben links am Projektnamen ein Warnzeichen, ebenso im Menü bei **Sicherung**. Auf der Seite steht der Grund. Meist ist der Ordner nicht erreichbar, etwa weil ein USB-Laufwerk nicht angeschlossen ist. Schließen Sie das Laufwerk an oder wählen Sie einen anderen Ordner. Sichern Sie danach mit **Jetzt sichern**.

## Sicherung im geöffneten Projekt wiederherstellen

Unter **Vorhandene Sicherungen** stehen die Sicherungen dieses Projekts aus dem gewählten Ordner. Sie sehen Datum, Art, Zahl der Personen und Größe.

1. Zeigen Sie mit der Maus auf die gewünschte Sicherung und klicken Sie auf **Wiederherstellen**. Liegt die Datei anderswo, klicken Sie auf **Andere Datei wiederherstellen…**.
2. Lesen Sie die Rückfrage und bestätigen Sie mit **Wiederherstellen**.

:::caution[Der aktuelle Stand wird ersetzt]
Alles, was Sie seit dieser Sicherung geändert haben, ist danach nicht mehr im Projekt. Prüfen Sie Projektname und Datum in der Rückfrage.
:::

Famtrace sichert vorher den aktuellen Stand, ohne Mediendateien. Er steht in der Liste als **Vor dem Wiederherstellen**. Die letzten drei solchen Sicherungen bleiben erhalten. Wollen Sie zurück, stellen Sie diese wieder her. Gelingt das Sichern vorher nicht, wird nichts verändert.

Nach dem Wiederherstellen lässt sich ein früherer [GEDCOM-Import](/famtrace/handbuch/gedcom/erneut-importieren/) nicht mehr mit **Zurücknehmen** rückgängig machen.

## Sicherung als neues Projekt öffnen, zum Beispiel auf einem neuen Rechner

1. Legen Sie die Sicherungsdatei auf den Rechner oder auf ein angeschlossenes Laufwerk.
2. Klicken Sie auf dem Startbildschirm auf **Sicherung wiederherstellen…**.
3. Wählen Sie die Datei.
4. Wählen Sie Ort und Namen für das neue Projekt und speichern Sie.

Famtrace legt das Projekt an und öffnet es. Ein vorhandenes Projekt wird dabei nicht überschrieben.

## Bilder und Dokumente nach dem Wiederherstellen

Liegt eine Datei noch an ihrem alten Platz, benutzt Famtrace sie weiter. Fehlt sie dort und steckt sie in der Sicherung, legt Famtrace sie im Ordner `media` beim Projekt ab. Dateien, die nicht in der Sicherung sind, suchen Sie mit [Medienordner festlegen](/famtrace/handbuch/quellen/medien/).

## Eine Sicherung löschen

Zeigen Sie mit der Maus auf die Sicherung, klicken Sie auf das Papierkorb-Symbol und bestätigen Sie. Die Datei wird endgültig entfernt.

## Meldung: Sicherung stammt von einer neueren Version

[Installieren Sie zuerst das Update](/famtrace/handbuch/einstellungen/updates/) und stellen Sie die Sicherung dann noch einmal wieder her.
