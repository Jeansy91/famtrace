---
title: GEDCOM-Datei importieren
description: So übernehmen Sie Daten aus einem anderen Ahnenprogramm Schritt für Schritt in Famtrace.
sidebar:
  order: 1
---

## Wofür brauche ich den Import?

GEDCOM ist das übliche Austauschformat für Stammbaumdaten. GEDCOM-Dateien enden auf `.ged`. Mit dem Import übernehmen Sie Personen, Familien, Ereignisse, Quellen und Medien aus einem anderen Programm. Famtrace liest GEDCOM 5.5.1 und 7.0.

## Vorher sichern

Famtrace ist eine Beta-Version. Bewahren Sie Ihre GEDCOM-Datei und die Daten Ihres bisherigen Programms auf. Ihre `.ged`-Datei wird durch Korrekturen beim Import nicht verändert. Hat Ihr Projekt schon Daten, [sichern Sie es](/famtrace/handbuch/einstellungen/sicherung/) vor dem Import.

## Import starten

Es gibt zwei Wege.

**In ein neues Projekt:**

1. Klicken Sie auf dem Startbildschirm auf **GEDCOM-Datei importieren…**.
2. Wählen Sie Ihre `.ged`-Datei.
3. Wählen Sie Ort und Namen für das neue Projekt und speichern Sie.

**In ein geöffnetes Projekt:**

1. Klicken Sie oben links auf den Projektnamen und dann auf **GEDCOM-Import**.
2. Klicken Sie auf **GEDCOM-Datei auswählen**.

Der Import führt Sie durch höchstens fünf Schritte: **Datei**, **Prüfen**, **Zuordnen**, **Abgleichen** und **Übernehmen**.

## Schritt 1: Datei

1. Kontrollieren Sie den **Dialekt**. Damit ist gemeint, welches Programm die Datei erzeugt hat, denn viele Programme haben Eigenheiten. Famtrace wählt ihn anhand der Datei vor.
2. Kontrollieren Sie die Vorschau der Zeilen mit Sonderzeichen.
3. Klicken Sie auf **Weiter**.

### Umlaute werden falsch dargestellt

Sehen Sie in der Vorschau seltsame Zeichen statt ä, ö, ü oder ß, ändern Sie den **Zeichensatz**. Er legt fest, wie die Buchstaben der Datei gelesen werden. Vorgewählt ist **Automatisch**. Probieren Sie andere Einträge aus, bis die Vorschau richtig aussieht.

## Schritt 2: Prüfen

Famtrace liest die Datei und zeigt Auffälligkeiten einzeln an. Das sind zum Beispiel nicht lesbare Daten, falsch kodierte Zeichen oder Verweise ins Leere.

![Schritt Prüfen: eine Auffälligkeit der Datei mit den Möglichkeiten, sie zu behandeln](../../../../assets/handbook/import-pruefen.png)

1. Lesen Sie den Ausschnitt aus der Datei.
2. Wählen Sie, was geschehen soll, zum Beispiel **Korrigieren** oder **Als Freitext übernehmen**.
3. Klicken Sie auf **Übernehmen und weiter**. Mit **Überspringen** gehen Sie zur nächsten offenen Auffälligkeit.
4. Sind alle entschieden, klicken Sie auf **Weiter**.

Wollen Sie nicht jede einzeln ansehen, klicken Sie auf **Rest wie vorgeschlagen**. Wo es keinen Vorschlag gibt, bleibt die Angabe unverändert. Findet Famtrace nichts, steht dort „Keine Auffälligkeiten“.

Hier kann Famtrace auch aus kirchlichen Feiertagen wie `Ostern 1756` ein Datum berechnen. Mehr zu Daten steht unter [Datum eingeben](/famtrace/handbuch/schreibweisen/datum/).

### Die Datei ist wahrscheinlich unvollständig

Bricht ein Export ab, fehlt der Datei hinten ein Teil. Famtrace erkennt das daran, dass das Dateiende (`0 TRLR`) fehlt, oder daran, dass die Datei auf Familien oder Quellen verweist, aber keine einzige enthält. Dann steht oben im Schritt **Prüfen** der Hinweis **Die Datei ist wahrscheinlich unvollständig** mit den Gründen.

Wiederholen Sie in diesem Fall den Export in Ihrem alten Programm und importieren Sie die neue Datei. Gehen Sie trotzdem weiter, fragt Famtrace erst nach. Die Frage nennt, was beim Import fehlen wird. Erst mit **Trotzdem importieren** geht es weiter.

### Bilder und Dokumente (Medien)

Nennt die Datei Bilder oder Dokumente, gibt es im Schritt **Prüfen** zusätzlich die Kachel **Medien**. Klicken Sie darauf. Sie sehen, welche Dateien gefunden wurden und welche fehlen.

- Mit **Ordner wählen…** zeigen Sie Famtrace, wo die Dateien eines Ordners liegen.
- Mit **Datei wählen…** ordnen Sie eine einzelne Datei zu.
- Entfernen Sie den Haken bei Medien, die Sie nicht übernehmen wollen.

Am einfachsten liegen die Medien im selben Ordner wie die `.ged`-Datei oder in Unterordnern davon. Dort sucht Famtrace selbst.

:::caution[Medien werden nicht kopiert]
Famtrace verknüpft die Dateien nur. Verschieben oder löschen Sie die Dateien nach dem Import nicht.
:::

## Schritt 3: Zuordnen

Dieser Schritt erscheint nur, wenn die Datei eigene Ereignisarten enthält. Das sind Ereignisse, die Ihr altes Programm selbst benannt hat.

Für jede entscheiden Sie, wie sie übernommen wird, zum Beispiel **Als Standard-Ereignis** oder **Eigene Ereignisart behalten**. Klicken Sie dann auf **Übernehmen und weiter**. Ihre Zuordnungen werden für das Projekt gespeichert und beim nächsten Import vorbelegt.

Bei **Als Assoziation (z. B. Pate, Patin, Trauzeuge)** wird im Import noch keine Person zugeordnet. Die Einträge kommen als Ereignisse ins Projekt und stehen danach unter **Prüfungen**, siehe [Assoziationen zuordnen](/famtrace/handbuch/datenqualitaet/pruefungen/#assoziationen-zuordnen).

## Schritt 4: Abgleichen

Beim Abgleichen verhindert Famtrace, dass Personen doppelt angelegt werden. In einem neuen, leeren Projekt entfällt der Schritt. Er entfällt auch, wenn es nichts zu entscheiden gibt.

Wählen Sie bei jeder aufgeführten Person oder Quelle den passenden Eintrag aus Ihrem Projekt. Gibt es keinen, wählen Sie **Als neue Person anlegen** oder **Als neue Quelle anlegen**. Klicken Sie am Ende auf **Weiter**.

Nach dem Import kann ein **Feldvergleich** folgen. Er zeigt, wo sich Datei und Projekt widersprechen. Sie wählen **Aktuell** (Ihr Wert), **Neu** (Wert aus der Datei) oder, wo angeboten, **Beide**. Dann klicken Sie auf **Abgleich anwenden**. Mit **Später prüfen** verschieben Sie das.

![Schritt Abgleichen: Feldvergleich mit dem aktuellen Wert, dem Wert aus der Datei und der Wahl Aktuell, Neu oder Beide](../../../../assets/handbook/import-abgleich.png)

Erkennt Famtrace die Datei als neuere Fassung eines früheren Imports, steht das schon im Schritt **Datei**. Dann übernimmt Famtrace Änderungen aus der Datei selbst, wenn Sie die Angabe seit dem letzten Import nicht bearbeitet haben. Gibt es nichts zu entscheiden, geschieht das sofort. Sonst zeigt der Vergleich die Fälle, die Sie klären müssen. Mehr dazu unter [Datei erneut importieren](/famtrace/handbuch/gedcom/erneut-importieren/).

## Schritt 5: Übernehmen

Jetzt werden die Daten in das Projekt geschrieben. Sie sehen den Fortschritt. Mit **Abbrechen** können Sie den Import stoppen, dann wird nichts übernommen. Während **Finalisieren** und **Aufräumen** ist das nicht mehr möglich. Am Ende steht **Import abgeschlossen**.

## Nach dem Import

- Die Ergebnisseite zählt, was übernommen wurde.
- Warten Ereignisse auf ihre Person, nennt die Ergebnisseite die Anzahl. **Assoziationen zuordnen** öffnet die Maske dafür.
- Mit **Protokoll anzeigen** lesen Sie Einzelheiten nach. Warnungen stehen dort unter **Warnungen**, nach Art gruppiert und mit einem Hinweis, was Sie tun können. Bei fehlenden Mediendateien führt Sie **Unter „Prüfungen“ ansehen** zur Liste der betroffenen Medien.
- Später öffnen Sie das Protokoll auf der Seite **GEDCOM-Import** unter **Frühere Importe** mit **Protokoll anzeigen**. Importe aus Versionen bis 0.12.0 haben dort kein Protokoll. Die Protokolle liegen auf diesem Rechner, nicht im Projekt.
- Famtrace prüft die Daten automatisch. Die Hinweise finden Sie in der Seitenleiste unter **Prüfungen**.
- Mit **Zu den Personen** sehen Sie Ihre Daten an.

War der Import ein Fehler, öffnen Sie über den Projektnamen wieder **GEDCOM-Import**. Unter **Letzter Import** können Sie ihn mit **Zurücknehmen** rückgängig machen. In einem schreibgeschützten Projekt fehlt dieser Knopf.

:::caution[Zurücknehmen]
Dabei gehen auch alle Änderungen verloren, die Sie seit dem Import gemacht haben.
:::

## Import und freie Version

Ohne Lizenz können Sie Projekte mit bis zu 250 Personen bearbeiten. Größere Dateien lassen sich trotzdem importieren. Das Projekt ist danach schreibgeschützt: Sie können lesen, suchen und exportieren, aber nichts ändern. Auch ein weiterer Import in dieses Projekt ist dann nicht möglich.

## Häufige Fragen

### Geht meine GEDCOM-Datei dabei kaputt?

Nein. Korrekturen wirken nur auf das, was importiert wird. Die Datei bleibt unverändert.

### Kann ich eine neuere Datei noch einmal importieren?

Ja. Famtrace vergleicht sie mit dem früheren Import, wenn es sie wiedererkennt. Datensätze, die in der Datei fehlen, werden nicht automatisch gelöscht.

### Was passiert mit fehlenden Bildern?

Medien, die nicht gefunden und nicht zugeordnet wurden, werden mit dem alten Pfad übernommen. Ein Pfad ist die Angabe, wo eine Datei liegt.
