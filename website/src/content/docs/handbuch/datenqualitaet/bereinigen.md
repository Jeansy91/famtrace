---
title: Bereinigen
description: So korrigierst du Schreibweisen, Ereignisarten und Angaben von Ereignissen in vielen Datensätzen auf einmal.
sidebar:
  order: 3
---

Unter **Bereinigen** in der Seitenleiste änderst du viele Datensätze auf einmal. Du hast vier Möglichkeiten: **Suchen und Ersetzen**, **Schreibweisen vereinheitlichen**, **Ereignisarten umstellen** und **Ereignisse bearbeiten**. Vor größeren Änderungen lohnt sich eine [Sicherung](/famtrace/handbuch/einstellungen/sicherung/).

## Suchen und Ersetzen

1. Gib bei **Suchen nach** den alten Text ein.
2. Gib bei **Ersetzen durch** den neuen Text ein.
3. Wähle bei **Suchen in** die Bereiche: **Orte**, **Ortsangaben in Ereignissen**, **Namen**, **Quellen**, **Ereignistexte** und **Notizen**.
4. Sieh dir die Treffer an. Jeder zeigt den Text vorher und nachher. Entferne den Haken, wo nichts geändert werden soll.
5. Klicke auf **… Treffer ersetzen**. Die Rückfrage zeigt, wie viele Treffer auf welche Felder entfallen.
6. Bestätige mit **Ersetzen**. Bei vielen Treffern zeigt ein Balken den Fortschritt.

Zur Suche gibt es **Ganzes Wort**, **Groß-/Kleinschreibung** und **Regulärer Ausdruck**. Ein regulärer Ausdruck ist eine Suchsprache mit Platzhaltern. Du brauchst ihn normalerweise nicht.

Manche Treffer sind gesperrt. Das passiert, wenn das Ergebnis leer wäre oder ein Ort danach so hieße wie ein vorhandener. Solche Orte führst du besser zusammen.

:::caution[Leeres Feld bei Ersetzen durch]
Lässt du **Ersetzen durch** leer, wird der gesuchte Text gelöscht.
:::

## Schreibweisen vereinheitlichen

Famtrace sammelt Werte, die sich nur in Umlauten, Großschreibung oder Leerzeichen unterscheiden.

1. Wähle das Feld: **Nachname**, **Vorname**, **Ortsangabe (Freitext)** oder **Archiv der Quelle**.
2. Wähle links eine Gruppe.
3. Wähle unter **Ziel** die richtige Schreibweise. Vorgewählt ist die häufigste.
4. Entferne bei **Ersetzen** den Haken an Schreibweisen, die bleiben sollen.
5. Klicke auf **Zu „…“ vereinheitlichen** und bestätige mit **Vereinheitlichen**.

Bei Namen kannst du **Klang ähnlich** zuschalten. Prüfe diese Gruppen besonders gut. **Alte Schreibweise als Namensvariante behalten** ist bei Namen angehakt. So bleibt die Schreibung aus der Quelle erhalten.

Mit **Gruppe ignorieren** blendest du eine Gruppe aus. Das gilt nur, bis du die Ansicht wechselst.

## Ereignisarten umstellen

Manche Programme erlauben eigene Namen für Ereignisse, etwa „Erneute Heirat“. Hier machst du daraus Standard-Ereignisarten oder Assoziationen, also Verbindungen wie Pate oder Trauzeuge. Die Möglichkeiten sind dieselben wie beim Schritt **Zuordnen** im [Import](/famtrace/handbuch/gedcom/import/).

1. Wähle links einen Namen.
2. Sieh dir die Beispiele an.
3. Wähle, wie umgestellt werden soll. Unten steht, wie viele Ereignisse sich ändern.
4. Klicke auf **… Ereignisse umstellen** und bestätige mit **Umstellen**.

Mit **Eigene Ereignisart behalten** und **Behalten** schlägt Famtrace den Namen nicht mehr vor. Unter **Behalten** links unten holst du ihn mit **Wiederherstellen** zurück. Deine Wahl gilt auch für künftige Importe.

### Selbst benannte Ereignisse als Assoziation übernehmen

Steht zum Beispiel „Pate“ oder „Trauzeuge“ als eigenes Ereignis bei einer Person, kannst du daraus eine [Assoziation](/famtrace/handbuch/personen/paten-und-trauzeugen/) machen. Das geht nur bei Ereignissen von Personen, nicht bei Familienereignissen oder Statuswerten.

1. Wähle links den Namen.
2. Wähle **Als Assoziation (z. B. Pate, Patin, Trauzeuge)**.
3. Kontrolliere die **Rolle**. Vorgeschlagen wird der Name des Ereignisses.
4. Wähle beim gezeigten Eintrag die Person oder das Paar, bei dem die Verbindung besteht, und dann das passende Ereignis, etwa die Taufe. Wird niemand Passendes angeboten, suche im Feld **Andere Person suchen (Nachname, Vorname)**.
5. Du kannst stattdessen **Als Notiz bei … behalten** oder **Als Ereignis behalten** wählen.
6. Klicke auf **Eintrag übernehmen und weiter** und gehe so die Einträge durch.
7. Klicke auf **… Ereignisse umstellen** und bestätige mit **Umstellen**.

Geändert wird nur, was du übernommen hast. Alle übrigen bleiben Ereignisse. Manche Einträge enthalten mehr, etwa Notizen oder Medien, und bleiben deshalb Ereignisse.

## Ereignisse bearbeiten: viele Ereignisse auf einmal ändern

Hier suchst du Ereignisse einer Art nach ihren Angaben und änderst alle Treffer in einem Schritt. Ein Beispiel: Jede Eheschließung vor Juni 1798, bei der die Art fehlt, wird als kirchlich gekennzeichnet.

![Reiter Ereignisse bearbeiten: Eheschließungen vor 1840 ohne Art der Heirat werden auf kirchlich gesetzt](../../../../assets/handbook/ereignisse-bearbeiten.png)

### Ereignisse suchen

1. Klicke auf den Reiter **Ereignisse bearbeiten**.
2. Wähle die **Ereignisart**, etwa **Eheschließung**.
3. Stelle unter **Bedingungen** ein, was zutreffen muss. Mit **Bedingung** kommt eine Zeile dazu. Alle Bedingungen müssen zugleich zutreffen.

Beim Datum wählst du **vor**, **ab**, **zwischen**, **fehlt** oder **vorhanden**. Bei anderen Angaben gibt es zum Beispiel **ist** oder **enthält**. Eine Zeile ohne Wert zählt nicht mit. Ereignisse, deren Datum fehlt oder zu ungenau für den Vergleich ist, sind bei einer Datumsbedingung nicht enthalten. Famtrace nennt ihre Zahl.

### Treffer ändern

1. Lege unter **Ändern** fest, was passieren soll: **setzen auf**, **leeren** oder, nur bei Notizen, **anhängen**. Mit **Änderung** änderst du weitere Angaben zugleich.
2. Prüfe die Treffer. Jeder zeigt vorher und nachher. Entferne den Haken, wo nichts geändert werden soll. **Alle abwählen** hilft, wenn du nur wenige ändern willst.
3. Klicke auf **… Ereignisse ändern**.
4. Lies Bedingungen und Änderungen in der Rückfrage und bestätige mit **Ändern**.

Das Datum selbst kannst du hier nicht ändern. Ohne Bedingung trifft die Änderung alle Ereignisse der gewählten Art. In einem schreibgeschützten Projekt kannst du nur suchen.

## Änderungen zurücknehmen

Direkt nach dem Ersetzen, Vereinheitlichen, Umstellen oder Ändern erscheint **Zurücknehmen**. Später gehst du so vor:

1. Klicke oben auf **Frühere Läufe**.
2. Klicke beim gewünschten Lauf auf **Zurücknehmen** und bestätige.

Ein Lauf ist eine solche Änderung in einem Schritt. Was du seitdem erneut geändert hast, bleibt unangetastet. Famtrace sagt dir, wie viele Werte zurückgesetzt und wie viele übersprungen wurden.
