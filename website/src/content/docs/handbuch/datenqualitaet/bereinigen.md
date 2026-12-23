---
title: Bereinigen
description: So korrigierst du Schreibweisen und Ereignisarten in vielen Datensätzen auf einmal.
sidebar:
  order: 3
---

Unter **Bereinigen** in der Seitenleiste änderst du viele Datensätze auf einmal. Du hast drei Möglichkeiten: **Suchen und Ersetzen**, **Schreibweisen vereinheitlichen** und **Ereignisarten umstellen**.

## Suchen und Ersetzen

1. Gib bei **Suchen nach** den alten Text ein.
2. Gib bei **Ersetzen durch** den neuen Text ein.
3. Wähle bei **Suchen in** die Bereiche: **Orte**, **Ortsangaben in Ereignissen**, **Namen**, **Quellen**, **Ereignistexte** und **Notizen**.
4. Sieh dir die Treffer an. Jeder zeigt den Text vorher und nachher. Entferne den Haken, wo nichts geändert werden soll.
5. Klicke auf **… Treffer ersetzen** und bestätige mit **Ersetzen**.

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

Manche Programme erlauben eigene Namen für Ereignisse, etwa „Erneute Heirat“. Hier machst du daraus Standard-Ereignisarten. Die Möglichkeiten sind dieselben wie beim Schritt **Zuordnen** im [Import](/famtrace/handbuch/gedcom/import/).

1. Wähle links einen Namen.
2. Sieh dir die Beispiele an.
3. Wähle, wie umgestellt werden soll. Unten steht, wie viele Ereignisse sich ändern.
4. Klicke auf **… Ereignisse umstellen** und bestätige mit **Umstellen**.

Mit **Eigene Ereignisart behalten** und **Behalten** schlägt Famtrace den Namen nicht mehr vor. Unter **Behalten** links unten holst du ihn mit **Wiederherstellen** zurück. Deine Wahl gilt auch für künftige Importe.

## Änderungen zurücknehmen

Direkt nach dem Ersetzen oder Umstellen erscheint **Zurücknehmen**. Später gehst du so vor:

1. Klicke oben auf **Frühere Läufe**.
2. Klicke beim gewünschten Lauf auf **Zurücknehmen** und bestätige.

Ein Lauf ist eine solche Änderung in einem Schritt. Was du seitdem erneut geändert hast, bleibt unangetastet. Famtrace sagt dir, wie viele Werte zurückgesetzt und wie viele übersprungen wurden.
