---
title: Datum eingeben
description: Diese Schreibweisen versteht Famtrace in den Datumsfeldern.
sidebar:
  order: 1
---

Sie tippen ein Datum so ein, wie Sie es schreiben würden. Neben Datumsfeldern finden Sie ein kleines „i“. Es zeigt Ihnen eine kurze Liste der Schreibweisen.

## Genaues Datum, nur Monat oder nur Jahr

| Eingabe | Bedeutung |
| --- | --- |
| `12.03.1850` | 12. März 1850 |
| `12. März 1850` | 12. März 1850 |
| `1850-03-12` | 12. März 1850 (Jahr, Monat, Tag) |
| `03.1850` | März 1850, Tag unbekannt |
| `März 1850` | März 1850, Tag unbekannt |
| `1850` | Jahr 1850, Tag und Monat unbekannt |

Wissen Sie nicht alles, lassen Sie den unbekannten Teil einfach weg.

## Ungefähres Datum (um, etwa, geschätzt)

| Eingabe | Bedeutung |
| --- | --- |
| `um 1850` | ungefähr 1850 |
| `ca. 1850` | ungefähr 1850 |
| `etwa 1850` | ungefähr 1850 |
| `berechnet 1850` | errechnet, zum Beispiel aus einer Altersangabe |
| `err. 1850` | errechnet |
| `geschätzt 1850` | geschätzt |

Nach dem Speichern zeigt Famtrace manchmal ein anderes Wort an. Aus `um 1850` wird zum Beispiel „etwa 1850“. Die Bedeutung bleibt gleich.

## Vor oder nach einem Datum

| Eingabe | Bedeutung |
| --- | --- |
| `vor 1850` | vor 1850 |
| `nach 12.03.1850` | nach dem 12. März 1850 |

## Spanne oder Zeitraum: zwischen und von … bis

Diese beiden Angaben sehen ähnlich aus, bedeuten aber Verschiedenes.

- **zwischen … und**: Etwas geschah einmal, irgendwann in dieser Spanne. Beispiel: eine Geburt.
- **von … bis**: Etwas dauerte diese ganze Zeit. Beispiel: ein Wohnort oder ein Amt.

| Eingabe | Bedeutung |
| --- | --- |
| `zwischen 1850 und 1855` | ein Zeitpunkt irgendwann zwischen 1850 und 1855 |
| `von 1850 bis 1855` | der Zeitraum von 1850 bis 1855 |
| `seit 1850` | Zeitraum mit Beginn 1850, Ende offen |
| `bis 1855` | Zeitraum mit Ende 1855, Beginn offen |

:::caution[Kein Bindestrich]
Eingaben wie `1850-1855` oder `1850 bis 1855` erkennt Famtrace nicht als Datum. Schreiben Sie `von 1850 bis 1855` oder `zwischen 1850 und 1855`.
:::

## Andere Kalender (julianisch, hebräisch, Revolutionskalender)

Ohne Zusatz gilt der heutige, gregorianische Kalender. Rechts im Datumsfeld sitzt ein kleiner Kalenderschalter. Bei gregorianischen Daten sehen Sie ihn erst, wenn Sie in das Feld klicken oder mit der Maus darauf zeigen. Zur Wahl stehen **Gregorianisch**, **Julianisch**, **Hebräisch** und **Französisch (Revolution)**.

Sie können den Kalender auch hinter das Datum schreiben:

| Eingabe | Bedeutung |
| --- | --- |
| `12.01.1700 jul.` | 12. Januar 1700, julianisch (alter Stil) |
| `um 1650 julianisch` | ungefähr 1650, julianisch |
| `10 FEB 1699/00` | Doppeljahr: 10. Februar, gerechnet als 1700 |
| `15 TSH 5600 hebr.` | 15. Tischri 5600, hebräisch |
| `1 VEND 10 frz. Rev.` | 1. Vendémiaire des Jahres 10, Revolutionskalender |
| `12 vendémiaire an III` | 12. Vendémiaire des Jahres 3, Revolutionskalender |

Bei einem julianischen Datum mit Tag zeigt Famtrace unter dem Feld, welchem gregorianischen Datum es entspricht.

Hebräische Monate geben Sie immer als Kürzel ein:

| Eingabe | Bedeutung |
| --- | --- |
| `TSH`, `CSH`, `KSL`, `TVT` | Tischri, Cheschwan, Kislew, Tewet |
| `SHV`, `ADR`, `ADS` | Schewat, Adar, Adar II |
| `NSN`, `IYR`, `SVN` | Nissan, Ijjar, Siwan |
| `TMZ`, `AAV`, `ELL` | Tammus, Aw, Elul |

Beim Revolutionskalender gehen die französischen Monatsnamen oder die Kürzel `VEND`, `BRUM`, `FRIM`, `NIVO`, `PLUV`, `VENT`, `GERM`, `FLOR`, `PRAI`, `MESS`, `THER`, `FRUC` und `COMP` (Ergänzungstage). Eine reine Zahlenschreibweise wie `01.02.5600` gibt es für hebräische Daten und Revolutionsdaten nicht.

## Datum in anderen Sprachen

Famtrace versteht auch Englisch, Französisch, Spanisch, Italienisch und Portugiesisch. Das ist praktisch beim Abschreiben aus fremden Urkunden.

| Eingabe | Bedeutung |
| --- | --- |
| `about 1850` | ungefähr 1850 |
| `vers 1850` | ungefähr 1850 (französisch) |
| `12 de marzo de 1850` | 12. März 1850 (spanisch) |
| `between 1850 and 1855` | zwischen 1850 und 1855 |
| `ABT 1850` | ungefähr 1850 (GEDCOM-Kürzel) |

GEDCOM ist das übliche Austauschformat für Stammbaumdaten. Seine englischen Kürzel wie `ABT` (ungefähr), `BEF` (vor) und `AFT` (nach) können Sie ebenfalls eingeben.

## Was passiert mit Text, der kein Datum ist?

Sie können auch Text wie `kurz nach dem Krieg` eintragen. Er geht nicht verloren. Famtrace bewahrt ihn als Freitext-Datum auf und markiert ihn mit einem Warndreieck.

Ein Freitext-Datum wird aber nicht als Datum ausgewertet:

- Famtrace kann nicht danach sortieren.
- Die Prüfungen auf widersprüchliche Angaben berücksichtigen es nicht.

Sehen Sie ein Warndreieck, obwohl Sie ein Datum gemeint haben, prüfen Sie die Schreibweise. `1850?` oder `Anfang 1850` sind zum Beispiel Freitext. Schreiben Sie stattdessen `um 1850`.

Kirchliche Feiertage wie `Ostern 1756` sind im Datumsfeld ebenfalls Freitext. Nur beim [GEDCOM-Import](/famtrace/handbuch/gedcom/import/) kann Famtrace im Schritt **Prüfen** daraus ein Datum berechnen.

## Datumsformat in den Einstellungen ändern

1. Öffnen Sie **Einstellungen**, dann **Allgemein**.
2. Wählen Sie bei **Datumsformat** eine Form: **31.01.1900**, **1900-01-31**, **01/31/1900** oder **31/01/1900**.

Famtrace zeigt Daten dann in dieser Form an. Dort gibt es auch **GEDCOM-Kurzformen für unscharfe Daten**. Damit steht zum Beispiel „ABT 1900“ statt „etwa 1900“ da.

:::caution[Schrägstriche]
Das Format entscheidet, wie Famtrace Eingaben mit Schrägstrichen liest. Nur bei **31/01/1900** bedeutet `03/04/1850` den 3. April 1850. Bei allen anderen Formaten bedeutet es den 4. März 1850. Schreibweisen mit Punkten sind immer Tag, Monat, Jahr.
:::
