---
title: GEDCOM-Datei importieren
description: So übernimmst du Daten aus einem anderen Ahnenprogramm Schritt für Schritt in Famtrace.
sidebar:
  order: 1
---

## Wofür brauche ich den Import?

GEDCOM ist das übliche Austauschformat für Stammbaumdaten. GEDCOM-Dateien enden auf `.ged`. Mit dem Import übernimmst du Personen, Familien, Ereignisse, Quellen und Medien aus einem anderen Programm. Famtrace liest GEDCOM 5.5.1 und 7.0.

## Vorher sichern

Famtrace ist eine Beta-Version. Bewahre deine GEDCOM-Datei und die Daten deines bisherigen Programms auf. Deine `.ged`-Datei wird durch Korrekturen beim Import nicht verändert. Hat dein Projekt schon Daten, [sichere es](/famtrace/handbuch/einstellungen/sicherung/) vor dem Import.

## Import starten

Es gibt zwei Wege.

**In ein neues Projekt:**

1. Klicke auf dem Startbildschirm auf **GEDCOM-Datei importieren…**.
2. Wähle deine `.ged`-Datei.
3. Wähle Ort und Namen für das neue Projekt und speichere.

**In ein geöffnetes Projekt:**

1. Klicke oben links auf den Projektnamen und dann auf **GEDCOM-Import**.
2. Klicke auf **GEDCOM-Datei auswählen**.

Der Import führt dich durch höchstens fünf Schritte: **Datei**, **Prüfen**, **Zuordnen**, **Abgleichen** und **Übernehmen**.

## Schritt 1: Datei

1. Kontrolliere den **Dialekt**. Damit ist gemeint, welches Programm die Datei erzeugt hat, denn viele Programme haben Eigenheiten. Famtrace wählt ihn anhand der Datei vor.
2. Kontrolliere die Vorschau der Zeilen mit Sonderzeichen.
3. Klicke auf **Weiter**.

### Umlaute werden falsch dargestellt

Siehst du in der Vorschau seltsame Zeichen statt ä, ö, ü oder ß, ändere den **Zeichensatz**. Er legt fest, wie die Buchstaben der Datei gelesen werden. Vorgewählt ist **Automatisch**. Probiere andere Einträge aus, bis die Vorschau richtig aussieht.

## Schritt 2: Prüfen

Famtrace liest die Datei und zeigt Auffälligkeiten einzeln an. Das sind zum Beispiel nicht lesbare Daten, falsch kodierte Zeichen oder Verweise ins Leere.

![Schritt Prüfen: eine Auffälligkeit der Datei mit den Möglichkeiten, sie zu behandeln](../../../../assets/handbook/import-pruefen.png)

1. Lies den Ausschnitt aus der Datei.
2. Wähle, was geschehen soll, zum Beispiel **Korrigieren** oder **Als Freitext übernehmen**.
3. Klicke auf **Übernehmen und weiter**. Mit **Überspringen** gehst du zur nächsten offenen Auffälligkeit.
4. Sind alle entschieden, klicke auf **Weiter**.

Willst du nicht jede einzeln ansehen, klicke auf **Rest wie vorgeschlagen**. Wo es keinen Vorschlag gibt, bleibt die Angabe unverändert. Findet Famtrace nichts, steht dort „Keine Auffälligkeiten“.

Hier kann Famtrace auch aus kirchlichen Feiertagen wie `Ostern 1756` ein Datum berechnen. Mehr zu Daten steht unter [Datum eingeben](/famtrace/handbuch/schreibweisen/datum/).

### Bilder und Dokumente (Medien)

Nennt die Datei Bilder oder Dokumente, gibt es im Schritt **Prüfen** zusätzlich die Kachel **Medien**. Klicke darauf. Du siehst, welche Dateien gefunden wurden und welche fehlen.

- Mit **Ordner wählen…** zeigst du Famtrace, wo die Dateien eines Ordners liegen.
- Mit **Datei wählen…** ordnest du eine einzelne Datei zu.
- Entferne den Haken bei Medien, die du nicht übernehmen willst.

Am einfachsten liegen die Medien im selben Ordner wie die `.ged`-Datei oder in Unterordnern davon. Dort sucht Famtrace selbst.

:::caution[Medien werden nicht kopiert]
Famtrace verknüpft die Dateien nur. Verschiebe oder lösche sie nach dem Import nicht.
:::

## Schritt 3: Zuordnen

Dieser Schritt erscheint nur, wenn die Datei eigene Ereignisarten enthält. Das sind Ereignisse, die dein altes Programm selbst benannt hat.

Für jede entscheidest du, wie sie übernommen wird, zum Beispiel **Als Standard-Ereignis** oder **Eigene Ereignisart behalten**. Klicke dann auf **Übernehmen und weiter**. Deine Zuordnungen werden für das Projekt gespeichert und beim nächsten Import vorbelegt.

## Schritt 4: Abgleichen

Beim Abgleichen verhindert Famtrace, dass Personen doppelt angelegt werden. In einem neuen, leeren Projekt entfällt der Schritt. Er entfällt auch, wenn es nichts zu entscheiden gibt.

Wähle bei jeder aufgeführten Person oder Quelle den passenden Eintrag aus deinem Projekt. Gibt es keinen, wähle **Als neue Person anlegen** oder **Als neue Quelle anlegen**. Klicke am Ende auf **Weiter**.

Nach dem Import kann ein **Feldvergleich** folgen. Er zeigt, wo sich Datei und Projekt widersprechen. Du wählst **Aktuell** (dein Wert), **Neu** (Wert aus der Datei) oder, wo angeboten, **Beide**. Dann klickst du auf **Abgleich anwenden**. Mit **Später prüfen** verschiebst du das.

![Schritt Abgleichen: Feldvergleich mit dem aktuellen Wert, dem Wert aus der Datei und der Wahl Aktuell, Neu oder Beide](../../../../assets/handbook/import-abgleich.png)

Erkennt Famtrace die Datei als neuere Fassung eines früheren Imports, steht das schon im Schritt **Datei**. Dann übernimmt Famtrace Änderungen aus der Datei selbst, wenn du die Angabe seit dem letzten Import nicht bearbeitet hast. Gibt es nichts zu entscheiden, geschieht das sofort. Sonst zeigt der Vergleich die Fälle, die du klären musst. Mehr dazu unter [Datei erneut importieren](/famtrace/handbuch/gedcom/erneut-importieren/).

## Schritt 5: Übernehmen

Jetzt werden die Daten in das Projekt geschrieben. Du siehst den Fortschritt. Mit **Abbrechen** kannst du den Import stoppen, dann wird nichts übernommen. Während **Finalisieren** und **Aufräumen** ist das nicht mehr möglich. Am Ende steht **Import abgeschlossen**.

## Nach dem Import

- Die Ergebnisseite zählt, was übernommen wurde.
- Mit **Protokoll anzeigen** liest du Einzelheiten und Warnungen nach.
- Famtrace prüft die Daten automatisch. Die Hinweise findest du in der Seitenleiste unter **Prüfungen**.
- Mit **Zu den Personen** siehst du deine Daten an.

War der Import ein Fehler, öffne über den Projektnamen wieder **GEDCOM-Import**. Unter **Letzter Import** kannst du ihn mit **Zurücknehmen** rückgängig machen. In einem schreibgeschützten Projekt fehlt dieser Knopf.

:::caution[Zurücknehmen]
Dabei gehen auch alle Änderungen verloren, die du seit dem Import gemacht hast.
:::

## Import und freie Version

Ohne Lizenz kannst du Projekte mit bis zu 250 Personen bearbeiten. Größere Dateien lassen sich trotzdem importieren. Das Projekt ist danach schreibgeschützt: Du kannst lesen, suchen und exportieren, aber nichts ändern. Auch ein weiterer Import in dieses Projekt ist dann nicht möglich.

## Häufige Fragen

### Geht meine GEDCOM-Datei dabei kaputt?

Nein. Korrekturen wirken nur auf das, was importiert wird. Die Datei bleibt unverändert.

### Kann ich eine neuere Datei noch einmal importieren?

Ja. Famtrace vergleicht sie mit dem früheren Import, wenn es sie wiedererkennt. Datensätze, die in der Datei fehlen, werden nicht automatisch gelöscht.

### Was passiert mit fehlenden Bildern?

Medien, die nicht gefunden und nicht zugeordnet wurden, werden mit dem alten Pfad übernommen. Ein Pfad ist die Angabe, wo eine Datei liegt.
