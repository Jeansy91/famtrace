---
title: Exportieren
description: So speicherst du deine Daten als GEDCOM-Datei für ein anderes Programm.
sidebar:
  order: 3
---

Mit dem Export gibst du deine Daten weiter. GEDCOM ist das übliche Austauschformat für Stammbaumdaten. Exportiert wird immer das ganze Projekt: alle Personen, Familien, Quellen und Medien. Dein Projekt wird dabei nicht verändert.

:::caution[Auch lebende Personen]
Beim Export gibt es keinen Datenschutzfilter. Die Datei enthält auch die Daten lebender Personen. Gib sie nur an Menschen weiter, die diese Daten sehen dürfen.
:::

## GEDCOM-Datei speichern

1. Klicke in der Seitenleiste auf **GEDCOM-Export**.
2. Wähle das **Zielprogramm**.
3. Wähle die **GEDCOM-Version**.
4. Klicke auf **Exportieren…**.
5. Wähle Ordner und Dateinamen und speichere. Vorgeschlagen wird `famtrace.ged`.

Am Ende steht **Export abgeschlossen** mit der Zahl der Datensätze. **Im Ordner anzeigen** öffnet den Ordner mit der Datei. Brichst du den Export mit **Abbrechen** ab, wird keine Datei geschrieben.

## Welches Zielprogramm soll ich wählen?

Wähle das Programm, das die Datei lesen soll. Ist es nicht in der Liste, nimm **Standard-GEDCOM**. Zur Wahl stehen außerdem Legacy Family Tree, Ancestry.com, Family Tree Maker, MyHeritage, RootsMagic, Gramps, webtrees / PhpGedView, Ahnenblatt, Ages! und Family Historian.

## GEDCOM 5.5.1 oder 7.0?

GEDCOM 5.5.1 ist die ältere Fassung, 7.0 die neuere. Vorgewählt ist 5.5.1. Nimm 7.0 nur, wenn du weißt, dass dein Zielprogramm es lesen kann. Zur Wahl steht 7.0 nur bei **Standard-GEDCOM** und webtrees / PhpGedView.

## Was geht beim Export verloren?

- Manche Programme speichern besondere Angaben, die nur sie selbst verstehen. Solche Angaben entfallen, wenn du für ein anderes Programm exportierst. Deine eigenen Zusatzfelder werden immer übernommen.
- Bilder und Dokumente stecken nicht in der Datei. Sie nennt nur, wo die Dateien liegen. Gib die Dateien bei Bedarf getrennt weiter.
- Meldet Famtrace ausgelassene Verweise, zeigten sie auf Einträge der ursprünglichen Datei, die es im Export nicht gibt.

:::tip[Keine Sicherung]
Der Export ist zum Weitergeben gedacht. Zum Sichern kopierst du den Projektordner, siehe [Installation](/famtrace/handbuch/erste-schritte/installation/).
:::
