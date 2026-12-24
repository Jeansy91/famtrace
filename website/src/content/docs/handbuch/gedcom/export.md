---
title: Exportieren
description: So speichern Sie Ihre Daten als GEDCOM-Datei für ein anderes Programm.
sidebar:
  order: 3
---

Mit dem Export geben Sie Ihre Daten weiter. GEDCOM ist das übliche Austauschformat für Stammbaumdaten. Exportiert wird immer das ganze Projekt: alle Personen, Familien, Quellen und Medien. Ihr Projekt wird dabei nicht verändert.

:::caution[Auch lebende Personen]
Beim Export gibt es keinen Datenschutzfilter. Die Datei enthält auch die Daten lebender Personen. Geben Sie die Datei nur an Menschen weiter, die diese Daten sehen dürfen.
:::

## GEDCOM-Datei speichern

1. Klicken Sie oben links auf den Projektnamen und dann auf **GEDCOM-Export**.
2. Wählen Sie das **Zielprogramm**.
3. Wählen Sie die **GEDCOM-Version**.
4. Klicken Sie auf **Exportieren…**.
5. Wählen Sie Ordner und Dateinamen und speichern Sie. Vorgeschlagen wird `famtrace.ged`.

Am Ende steht **Export abgeschlossen** mit der Zahl der Datensätze. **Im Ordner anzeigen** öffnet den Ordner mit der Datei. Brechen Sie den Export mit **Abbrechen** ab, wird keine Datei geschrieben.

## Welches Zielprogramm soll ich wählen?

Wählen Sie das Programm, das die Datei lesen soll. Ist es nicht in der Liste, nehmen Sie **Standard-GEDCOM**. Zur Wahl stehen außerdem Legacy Family Tree, Ancestry.com, Family Tree Maker, MyHeritage, RootsMagic, Gramps, webtrees / PhpGedView, Ahnenblatt, Ages! und Family Historian.

## GEDCOM 5.5.1 oder 7.0?

GEDCOM 5.5.1 ist die ältere Fassung, 7.0 die neuere. Vorgewählt ist 5.5.1. Nehmen Sie 7.0 nur, wenn Sie wissen, dass Ihr Zielprogramm es lesen kann. Zur Wahl steht 7.0 nur bei **Standard-GEDCOM** und webtrees / PhpGedView.

## Was geht beim Export verloren?

- Manche Programme speichern besondere Angaben, die nur sie selbst verstehen. Solche Angaben entfallen, wenn Sie für ein anderes Programm exportieren. Ihre eigenen Zusatzfelder werden immer übernommen.
- Bilder und Dokumente stecken nicht in der Datei. Sie nennt nur, wo die Dateien liegen. Geben Sie die Dateien bei Bedarf getrennt weiter.
- Meldet Famtrace ausgelassene Verweise, zeigten sie auf Einträge der ursprünglichen Datei, die es im Export nicht gibt.

:::tip[Keine Sicherung]
Der Export ist zum Weitergeben gedacht. Zum Sichern nehmen Sie die [Sicherung](/famtrace/handbuch/einstellungen/sicherung/).
:::
