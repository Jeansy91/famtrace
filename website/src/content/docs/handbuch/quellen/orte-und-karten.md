---
title: Orte und Karten
description: So schreiben Sie Ortsnamen, suchen Orte im GOV, setzen Koordinaten und halten die Ortsliste sauber.
sidebar:
  order: 2
---

## Wie schreibe ich einen Ortsnamen?

Schreiben Sie vom Kleinsten zum Größten und trennen Sie die Ebenen mit Kommas.

| Eingabe | Bedeutung |
| --- | --- |
| `Kollweiler, Kaiserslautern, Rheinland-Pfalz, Deutschland` | Ort, Landkreis, Bundesland, Land |
| `Kollweiler` | nur der Ort |
| `Sanderstead, , England` | die leere Stelle steht für eine unbekannte Ebene |

In Listen steht der erste Teil groß und der Rest darunter. Groß- und Kleinschreibung zählt nicht: „berlin“ findet den vorhandenen Ort „Berlin“.

## Einem Ereignis einen Ort zuweisen

1. Tippen Sie im Ortsfeld des Ereignisses den Anfang des Namens.
2. Klicken Sie auf den passenden Vorschlag.
3. Fehlt der Ort, klicken Sie auf **＋ „…“ als neuen Ort anlegen**, ergänzen Sie die Angaben und klicken Sie auf **Speichern**.

:::note[Vorschlag auswählen]
Tippen Sie nur Text ein und wählen nichts aus, steht er beim Ereignis, ist aber nicht mit einem Eintrag in der Ortsliste verknüpft.
:::

## Einen Ort in der Ortsliste anlegen

1. Klicken Sie in der Seitenleiste auf **Orte** und dann auf **+ Neuer Ort**.
2. Geben Sie den Namen ein.
3. Ergänzen Sie nach Bedarf **Sprache**, Namensvarianten, Koordinaten, **Notizen**, Quellen und Medien.
4. Klicken Sie auf **Speichern**.

Bei **Sprache** steht ein kurzer genormter Code, zum Beispiel `de` für Deutsch.

:::caution[Name schon vorhanden]
Gibt es den Namen schon, legt Famtrace keinen zweiten Ort an. Koordinaten und Notizen aus dem neuen Fenster werden dann nicht übernommen. Öffnen Sie stattdessen den vorhandenen Ort.
:::

Ändern Sie später den Namen eines Ortes, ändert er sich bei allen verknüpften Ereignissen mit.

## Frühere und fremdsprachige Ortsnamen: Namensvarianten

1. Öffnen Sie den Ort.
2. Klicken Sie auf **＋ Namensvariante hinzufügen**.
3. Geben Sie den Namen ein, zum Beispiel `Cölln`, und wenn Sie wollen die Sprache.

Auch über eine Variante finden Sie den Ort bei der Suche. Bei einem vorhandenen Ort ist die Variante gespeichert, sobald Sie die Zeile verlassen. Zum Ändern entfernen Sie die Variante und legen sie neu an.

## Ort im GOV suchen

Das GOV (Geschichtliches Orts-Verzeichnis) ist eine Ortsdatenbank des Vereins für Computergenealogie.

1. Geben Sie im Ortsfenster den Namen ein und klicken Sie auf **In GOV suchen**.
2. Klicken Sie auf **Suchen**.
3. Vergleichen Sie die Treffer anhand von Art, Zugehörigkeit und Lage auf der Karte. Gleiche Namen gibt es oft mehrmals.
4. Klicken Sie auf den richtigen Treffer und dann auf **Auswählen**.
5. Speichern Sie den Ort.

Famtrace übernimmt die Koordinaten, sofern das GOV welche kennt, und setzt den Namen mit den übergeordneten Ebenen zusammen. Das GOV führt oft mehrere Zugehörigkeiten aus verschiedenen Zeiten. Prüfen Sie den Namen deshalb und ändern Sie ihn bei Bedarf.

Ändern Sie danach die Koordinaten von Hand oder auf der Karte, ist der Ort nicht mehr mit dem GOV-Eintrag verknüpft.

## Koordinaten und Karte

Sie haben zwei Möglichkeiten:

- Tragen Sie **Breitengrad** und **Längengrad** ein, zum Beispiel `52.52` und `13.405`. Es braucht beide Werte.
- Klicken Sie auf **Karte** und dann auf die Stelle in der Karte.

Mit **Karte ausblenden** schließen Sie die Karte wieder. Die Karten stammen von OpenStreetMap.

## Brauche ich Internet?

Für die GOV-Suche und für die Karten brauchen Sie eine Internetverbindung. Namen, Koordinaten und die Ortsliste bearbeiten Sie auch ohne Internet.

## Alle Ereignisse an einem Ort anzeigen

Klicken Sie in der Liste **Orte** in der Spalte **Verknüpfungen** auf die Zahl. Oder doppelklicken Sie auf den Ort. Ein einfacher Klick auf die Zeile öffnet ihn zum Bearbeiten. Mit **Orte durchsuchen…** finden Sie Orte über den Anfang ihres Namens.

## Doppelte Orte zusammenführen

1. Kreuzen Sie genau zwei Orte an und klicken Sie auf **Zusammenführen**. Oder klicken Sie auf **Zusammenführen mit …** und suchen Sie den zweiten Ort.
2. Der Ort mit mehr Verknüpfungen bleibt erhalten. Mit dem Symbol zum Tauschen drehen Sie das um.
3. Wählen Sie bei Unterschieden **Links**, **Rechts** oder, wo möglich, **Beide**. Beim Namen ist **Beide** vorgewählt: Der andere Name wird zur Namensvariante.
4. Klicken Sie auf **Zusammenführen** und bestätigen Sie.

Direkt danach bietet die Liste **Rückgängig** an. Verlassen Sie die Liste, ist der Knopf weg.

## Unbenutzte Orte entfernen und Orte löschen

Mit **Einträge aktualisieren** zeigt Famtrace Orte, die nirgends mehr verwendet werden. Orte mit dem Hinweis **hat eigene Angaben**, etwa Koordinaten oder Notizen, sind nicht angehakt. Prüfen Sie die Haken und bestätigen Sie. Das Fenster hat keinen Rückgängig-Knopf.

Einen einzelnen Ort löschen Sie in der Tabelle mit dem Papierkorb-Symbol. Bei verknüpften Ereignissen bleibt der Ortstext stehen. Quellenzitate des Ortes werden mitgelöscht.
