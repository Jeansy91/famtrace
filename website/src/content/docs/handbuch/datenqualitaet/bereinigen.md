---
title: Bereinigen
description: So korrigieren Sie Schreibweisen, Ereignisarten und Angaben von Ereignissen in vielen Datensätzen auf einmal.
sidebar:
  order: 3
---

Unter **Bereinigen** in der Seitenleiste ändern Sie viele Datensätze auf einmal. Sie haben vier Möglichkeiten: **Suchen und Ersetzen**, **Schreibweisen vereinheitlichen**, **Ereignisarten umstellen** und **Ereignisse bearbeiten**. Vor größeren Änderungen lohnt sich eine [Sicherung](/famtrace/handbuch/einstellungen/sicherung/).

## Suchen und Ersetzen

1. Geben Sie bei **Suchen nach** den alten Text ein.
2. Geben Sie bei **Ersetzen durch** den neuen Text ein.
3. Wählen Sie bei **Suchen in** die Bereiche: **Orte**, **Ortsangaben in Ereignissen**, **Namen**, **Quellen**, **Ereignistexte** und **Notizen**.
4. Sehen Sie sich die Treffer an. Jeder zeigt den Text vorher und nachher. Entfernen Sie den Haken, wo nichts geändert werden soll.
5. Klicken Sie auf **… Treffer ersetzen**. Die Rückfrage zeigt, wie viele Treffer auf welche Felder entfallen.
6. Bestätigen Sie mit **Ersetzen**. Bei vielen Treffern zeigt ein Balken den Fortschritt.

Zur Suche gibt es **Ganzes Wort**, **Groß-/Kleinschreibung** und **Regulärer Ausdruck**. Ein regulärer Ausdruck ist eine Suchsprache mit Platzhaltern. Sie brauchen ihn normalerweise nicht.

Manche Treffer sind gesperrt. Das passiert, wenn das Ergebnis leer wäre oder ein Ort danach so hieße wie ein vorhandener. Solche Orte führen Sie besser zusammen.

:::caution[Leeres Feld bei Ersetzen durch]
Lassen Sie **Ersetzen durch** leer, wird der gesuchte Text gelöscht.
:::

## Schreibweisen vereinheitlichen

Famtrace sammelt Werte, die sich nur in Umlauten, Großschreibung oder Leerzeichen unterscheiden.

1. Wählen Sie das Feld: **Nachname**, **Vorname**, **Ortsangabe (Freitext)** oder **Archiv der Quelle**.
2. Wählen Sie links eine Gruppe.
3. Wählen Sie unter **Ziel** die richtige Schreibweise. Vorgewählt ist die häufigste.
4. Entfernen Sie bei **Ersetzen** den Haken an Schreibweisen, die bleiben sollen.
5. Klicken Sie auf **Zu „…“ vereinheitlichen** und bestätigen Sie mit **Vereinheitlichen**.

Bei Namen können Sie **Klang ähnlich** zuschalten. Prüfen Sie diese Gruppen besonders gut. **Alte Schreibweise als Namensvariante behalten** ist bei Namen angehakt. So bleibt die Schreibung aus der Quelle erhalten.

Mit **Gruppe ignorieren** blenden Sie eine Gruppe aus. Das gilt nur, bis Sie die Ansicht wechseln.

## Ereignisarten umstellen

Manche Programme erlauben eigene Namen für Ereignisse, etwa „Erneute Heirat“. Hier machen Sie daraus Standard-Ereignisarten oder Assoziationen, also Verbindungen wie Pate oder Trauzeuge. Die Möglichkeiten sind dieselben wie beim Schritt **Zuordnen** im [Import](/famtrace/handbuch/gedcom/import/).

1. Wählen Sie links einen Namen.
2. Sehen Sie sich die Beispiele an.
3. Wählen Sie, wie umgestellt werden soll. Unten steht, wie viele Ereignisse sich ändern.
4. Klicken Sie auf **… Ereignisse umstellen** und bestätigen Sie mit **Umstellen**.

Mit **Eigene Ereignisart behalten** und **Behalten** schlägt Famtrace den Namen nicht mehr vor. Unter **Behalten** links unten holen Sie ihn mit **Wiederherstellen** zurück. Ihre Wahl gilt auch für künftige Importe.

### Selbst benannte Ereignisse als Assoziation übernehmen

Steht zum Beispiel „Pate“ oder „Trauzeuge“ als eigenes Ereignis bei einer Person, können Sie daraus eine [Assoziation](/famtrace/handbuch/personen/paten-und-trauzeugen/) machen. Das geht nur bei Ereignissen von Personen, nicht bei Familienereignissen oder Statuswerten.

1. Wählen Sie links den Namen.
2. Wählen Sie **Als Assoziation (z. B. Pate, Patin, Trauzeuge)**.
3. Kontrollieren Sie die **Rolle**. Vorgeschlagen wird der Name des Ereignisses.
4. Wählen Sie beim gezeigten Eintrag die Person oder das Paar, bei dem die Verbindung besteht, und dann das passende Ereignis, etwa die Taufe. Wird niemand Passendes angeboten, suchen Sie im Feld **Andere Person suchen (Nachname, Vorname)**.
5. Sie können stattdessen **Als Notiz bei … behalten** oder **Als Ereignis behalten** wählen.
6. Klicken Sie auf **Eintrag übernehmen und weiter** und gehen Sie so die Einträge durch.
7. Klicken Sie auf **… Ereignisse umstellen** und bestätigen Sie mit **Umstellen**.

Geändert wird nur, was Sie übernommen haben. Alle übrigen bleiben Ereignisse. Manche Einträge enthalten mehr, etwa Notizen oder Medien, und bleiben deshalb Ereignisse.

## Ereignisse bearbeiten: viele Ereignisse auf einmal ändern

Hier suchen Sie Ereignisse einer Art nach ihren Angaben und ändern alle Treffer in einem Schritt. Ein Beispiel: Jede Eheschließung vor Juni 1798, bei der die Art fehlt, wird als kirchlich gekennzeichnet.

![Reiter Ereignisse bearbeiten: Eheschließungen vor 1840 ohne Art der Heirat werden auf kirchlich gesetzt](../../../../assets/handbook/ereignisse-bearbeiten.png)

### Ereignisse suchen

1. Klicken Sie auf den Reiter **Ereignisse bearbeiten**.
2. Wählen Sie die **Ereignisart**, etwa **Eheschließung**.
3. Stellen Sie unter **Bedingungen** ein, was zutreffen muss. Mit **Bedingung** kommt eine Zeile dazu. Alle Bedingungen müssen zugleich zutreffen.

Beim Datum wählen Sie **vor**, **ab**, **zwischen**, **fehlt** oder **vorhanden**. Bei anderen Angaben gibt es zum Beispiel **ist** oder **enthält**. Eine Zeile ohne Wert zählt nicht mit. Ereignisse, deren Datum fehlt oder zu ungenau für den Vergleich ist, sind bei einer Datumsbedingung nicht enthalten. Famtrace nennt ihre Zahl.

### Treffer ändern

1. Legen Sie unter **Ändern** fest, was passieren soll: **setzen auf**, **leeren** oder, nur bei Notizen, **anhängen**. Mit **Änderung** ändern Sie weitere Angaben zugleich.
2. Prüfen Sie die Treffer. Jeder zeigt vorher und nachher. Entfernen Sie den Haken, wo nichts geändert werden soll. **Alle abwählen** hilft, wenn Sie nur wenige ändern wollen.
3. Klicken Sie auf **… Ereignisse ändern**.
4. Lesen Sie Bedingungen und Änderungen in der Rückfrage und bestätigen Sie mit **Ändern**.

Das Datum selbst können Sie hier nicht ändern. Ohne Bedingung trifft die Änderung alle Ereignisse der gewählten Art. In einem schreibgeschützten Projekt können Sie nur suchen.

## Änderungen zurücknehmen

Direkt nach dem Ersetzen, Vereinheitlichen, Umstellen oder Ändern erscheint **Zurücknehmen**. Später gehen Sie so vor:

1. Klicken Sie oben auf **Frühere Läufe**.
2. Klicken Sie beim gewünschten Lauf auf **Zurücknehmen** und bestätigen Sie.

Ein Lauf ist eine solche Änderung in einem Schritt. Was Sie seitdem erneut geändert haben, bleibt unangetastet. Famtrace sagt Ihnen, wie viele Werte zurückgesetzt und wie viele übersprungen wurden.
