---
title: Prüfungen
description: So finden Sie widersprüchliche Angaben und mögliche Dubletten in Ihrem Projekt.
sidebar:
  order: 1
---

Famtrace prüft Ihre Daten auf Widersprüche und mögliche Dubletten. Eine Dublette ist ein Eintrag, der doppelt erfasst wurde. Jede Auffälligkeit heißt **Hinweis**. Ein Hinweis ändert nichts an Ihren Daten.

## Wann wird geprüft?

Die Prüfung läuft von selbst nach einem Import und nach Ihren Änderungen. Die Dublettensuche startet erst, wenn Sie kurz nicht mehr bearbeiten. Mit **Alles neu prüfen** starten Sie einen vollständigen Durchlauf.

Sie finden die Hinweise in der Seitenleiste unter **Prüfungen**. Gehören sie zu einer Person oder Familie, stehen sie auch auf deren Seite.

![Seite Prüfungen: links die Arten von Hinweisen, rechts die einzelnen Hinweise](../../../../assets/handbook/pruefungen.png)

## Fehler, Warnungen und Infos

Die Hinweise sind links nach Art gruppiert. **Fehler** sind eindeutige Widersprüche. **Warnungen** sind sehr unwahrscheinliche Angaben. **Infos** sollten Sie sich ansehen, sie können aber richtig sein.

Bei ungenauen Daten wie `um 1850` meldet Famtrace nur dann etwas, wenn der Widerspruch auch bei günstigster Auslegung bleibt. Freitext-Daten werden nicht geprüft.

## Hinweise zu Geburt, Tod und Ereignissen

| Hinweis | Bedeutung |
| --- | --- |
| Geburt nach Tod | Das Geburtsdatum liegt nach dem Sterbedatum. |
| Ereignis vor Geburt | Ein Ereignis liegt vor der Geburt. |
| Ereignis nach Tod | Ein Ereignis, das zu Lebzeiten geschieht, liegt nach dem Tod. |
| Bestattung o. Ä. vor Tod | Ein Ereignis nach dem Tod, etwa die Bestattung, liegt vor dem Sterbedatum. |
| Datum in Zukunft | Ein Datum liegt nach dem heutigen Tag. |
| Datum weit vor allen anderen | Ein Datum liegt mehr als 150 Jahre vor dem Hauptteil Ihrer Daten, oft ein Tippfehler. |
| Lebensspanne zu lang | Zwischen Geburt und Tod liegen mehr als 120 Jahre. |

## Hinweise zu Eltern, Kindern und Ehen

Als Mutter gilt die Ehefrau der Familie, als Vater der Ehemann. Die Alters- und Geburtsprüfungen betrachten nur leibliche Kinder.

| Hinweis | Wird gemeldet, wenn |
| --- | --- |
| Mutter zu jung | die Mutter bei der Geburt unter 12 Jahre alt war |
| Mutter zu alt | die Mutter bei der Geburt über 60 Jahre alt war |
| Vater zu jung | der Vater bei der Geburt unter 14 Jahre alt war |
| Vater zu alt | der Vater bei der Geburt über 90 Jahre alt war |
| Kind vor Elternteil geboren | das Kind älter ist als Vater oder Mutter |
| Zeugung nach Tod des Vaters | das Kind mehr als 302 Tage nach dem Tod des Vaters geboren wurde |
| Geschwisterabstand unplausibel | zwei Geschwister weniger als 200 Tage auseinander liegen |
| Heirat vor Geburt | die Heirat vor der Geburt eines Partners liegt |
| Heirat im Kindesalter | ein Partner bei der Heirat unter 14 Jahre alt war |
| Scheidung und Annullierung | zu einer Ehe beides eingetragen ist |

Zwillinge und andere Mehrlinge meldet Famtrace beim Geschwisterabstand nicht, wenn sie höchstens zwei Tage auseinander liegen oder als Mehrlinge verknüpft sind.

## Hinweise zu Verknüpfungen

| Hinweis | Bedeutung |
| --- | --- |
| Zirkel in der Abstammung | Eine Person ist ihr eigener Vorfahr. |
| Elternteil und Kind zugleich | Eine Person ist in derselben Familie Partner und Kind. |
| Mit sich selbst verheiratet | Beide Partner sind dieselbe Person. |
| Mehrere leibliche Elternpaare | Ein Kind ist in mehreren Familien als leiblich eingetragen. |

## Hinweise zu doppelten Einträgen

- **Mögliche Dublette**: zwei Personen sehen nach derselben Person aus. Siehe [Dubletten zusammenführen](/famtrace/handbuch/datenqualitaet/dubletten/).
- **Ort möglicherweise doppelt**: Orte mit gleicher Schreibweise, zum Beispiel „München“ und „Muenchen“. Liegen ihre Koordinaten mehr als 5 km auseinander, wird nichts gemeldet.
- **Ort mit weniger Ebenen doppelt**: etwa „Ingelheim“ und „Ingelheim, Rheinland-Pfalz“.
- **Quelle möglicherweise doppelt**: gleicher Titel und passender Autor.
- **Registerbegriff möglicherweise doppelt**: gleicher Name im selben Register.
- **Paar hat mehrere Familien**: Bei einer erneuten Heirat ist das richtig.

## Hinweise bearbeiten

Klicken Sie auf den Namen, um die Person oder Familie zu öffnen und die Angabe zu korrigieren. Bei Dubletten gibt es **Vergleichen** oder **Zusammenführen**. Doppelte Orte, Quellen, Register und Familien können Sie mit **Alle durchgehen** nacheinander ansehen. Direkt nach dem Zusammenführen bietet Famtrace **Rückgängig** an.

## Hinweis ignorieren und wiederherstellen

Ist eine Angabe richtig, obwohl sie ungewöhnlich ist, klicken Sie auf **Ignorieren**.

So holen Sie einen Hinweis zurück:

1. Klicken Sie links ganz unten auf **Ignoriert**.
2. Klicken Sie beim Hinweis auf **Wiederherstellen**.

## Hinweise filtern und sortieren

- Über den Listen wählen Sie **Alle**, **Personen**, **Familien**, **Orte**, **Quellen** oder **Register**. Die Auswahl erscheint, wenn es Hinweise zu mehreren Arten gibt.
- Mit **Namen filtern…** suchen Sie innerhalb einer Gruppe nach einem Namen.
- Bei **Sortieren:** wählen Sie **Name**, **Abstand** oder **Datum**. Der Abstand sagt, wie weit die Angabe daneben liegt. Ein zweiter Klick dreht die Reihenfolge um. **Abstand** und **Datum** gibt es nur, wo solche Werte vorhanden sind.
