---
title: Umstieg von einem anderen Programm
description: So bringen Sie Ihre Daten aus einem anderen Ahnenprogramm zu Famtrace und prüfen das Ergebnis.
sidebar:
  order: 4
---

Ihre Daten wandern als GEDCOM-Datei zu Famtrace. GEDCOM ist das übliche Austauschformat für Stammbaumdaten, die Dateien enden auf `.ged`.

:::caution[Altes Programm behalten]
Famtrace ist eine Beta-Version. Löschen Sie Ihr bisheriges Programm und seine Daten nicht.
:::

## Daten aus dem alten Programm exportieren

Die meisten Ahnenprogramme haben eine Exportfunktion für GEDCOM. Wo sie sitzt, steht in der Hilfe Ihres Programms.

- Wählen Sie GEDCOM 5.5.1 oder 7.0. Beide liest Famtrace.
- Exportieren Sie alle Personen, möglichst mit Notizen, Quellen und Medien.
- Können Sie den Zeichensatz wählen, nehmen Sie UTF-8. Er stellt Umlaute zuverlässig dar.
- Die `.ged`-Datei enthält meist nur Verweise auf Bilder und Dokumente. Legen Sie diese Dateien in denselben Ordner wie die Datei oder in Unterordner davon.

## Daten in Famtrace importieren

1. Klicken Sie auf dem Startbildschirm auf **GEDCOM-Datei importieren…**.
2. Wählen Sie Ihre Datei, dann Ort und Namen für das neue Projekt.
3. Prüfen Sie im Schritt **Datei** den **Dialekt**. Er sagt Famtrace, aus welchem Programm die Datei kommt.
4. Folgen Sie den weiteren Schritten.

Jeder Schritt ist unter [Datei importieren](/famtrace/handbuch/gedcom/import/) erklärt. Ohne Lizenz ist ein Projekt mit mehr als 250 Personen nach dem Import [schreibgeschützt](/famtrace/handbuch/einstellungen/lizenz/).

## Was passiert mit den Besonderheiten meines alten Programms?

Viele Programme speichern zusätzliche Angaben, die nicht zum GEDCOM-Standard gehören. Für diese Programme können Sie einen eigenen **Dialekt** wählen: Ages!, Ahnenblatt, Ancestry.com, Family Historian, Family Tree Maker, Gramps, Legacy Family Tree, MyHeritage, RootsMagic und webtrees / PhpGedView. Für alle anderen gibt es **Standard-GEDCOM**.

Wie viel Famtrace über die Eigenheiten weiß, ist von Programm zu Programm verschieden. Prüfen Sie Ihre Daten deshalb nach.

- Bekannte Zusatzangaben übernimmt Famtrace in passende Felder. Bei Legacy wird zum Beispiel aus „Never Married“ die Angabe „Anzahl Ehen: 0“.
- Selbst benannte Ereignisse ordnen Sie im Schritt **Zuordnen** zu. Später geht das auch unter **Bereinigen** im Bereich **Ereignisarten umstellen**.
- Unbekannte Zusatzangaben stehen bei Personen und Familien unter **Weitere Felder**.

Steht dort ein kryptisches Kürzel wie `_HTITL`, können Sie ihm in den [Einstellungen](/famtrace/handbuch/einstellungen/allgemein/) unter **Eigene Tags** einen verständlichen Namen geben.

## Nach dem Import kontrollieren

1. Vergleichen Sie die Zahlen auf der Ergebnisseite mit Ihrem alten Programm, vor allem Personen und Familien.
2. Lesen Sie mit **Protokoll anzeigen** die Hinweise.
3. Öffnen Sie einige Personen, die Sie gut kennen. Prüfen Sie Namen, Umlaute, Daten, Orte, Ehen, Kinder und Quellen.
4. Sehen Sie unter **Medien** nach, ob Dateien [nicht gefunden](/famtrace/handbuch/einstellungen/probleme/#medien-werden-nicht-gefunden-bilder-fehlen) wurden.
5. Arbeiten Sie die [Prüfungen](/famtrace/handbuch/datenqualitaet/pruefungen/) durch.

Stimmt etwas Grundlegendes nicht, [nehmen Sie den Import zurück](/famtrace/handbuch/einstellungen/probleme/#import-zurücknehmen) und versuchen Sie es mit einem anderen Dialekt oder Zeichensatz.

## Kann ich später zurück oder parallel arbeiten?

Sie können Ihre Daten jederzeit [als GEDCOM exportieren](/famtrace/handbuch/gedcom/export/). Dabei wählen Sie das Zielprogramm. Angaben, die nur ein anderes Programm versteht, entfallen. Haben Sie im alten Programm weitergearbeitet, lesen Sie [Datei erneut importieren](/famtrace/handbuch/gedcom/erneut-importieren/).
