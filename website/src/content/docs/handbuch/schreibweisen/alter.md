---
title: Alter eingeben
description: Diese Schreibweisen versteht Famtrace im Feld für das Alter bei einem Ereignis.
sidebar:
  order: 2
---

In Urkunden steht oft ein Alter, zum Beispiel „gestorben im Alter von 4 Jahren und 3 Monaten“. Dieses Alter tragen Sie beim Ereignis ein. Famtrace rechnet in diesem Feld nichts aus, es hält fest, was Sie abschreiben.

## Wo finde ich das Feld Alter?

1. Öffnen Sie ein Ereignis zum Bearbeiten oder legen Sie ein neues an.
2. Sehen Sie kein Feld **Alter**, klicken Sie auf **Weitere Felder anzeigen**.

Soll das Feld immer sichtbar sein, öffnen Sie **Einstellungen**, dann **Ereignisse**, und schalten Sie bei **Optionale Felder anzeigen** den Eintrag **Alter** ein. Ist schon ein Alter eingetragen, erscheint das Feld von selbst.

Neben dem Feld sitzt ein kleines „i“. Es zeigt Ihnen eine kurze Liste der Schreibweisen.

## Jahre, Monate, Wochen und Tage

| Eingabe | Bedeutung |
| --- | --- |
| `26` | 26 Jahre |
| `26 J.`, `26J`, `26 Jahre` | 26 Jahre |
| `4 J. 3 M.`, `4 J. 3 Mon.` | 4 Jahre und 3 Monate |
| `4J 3M 12T` | 4 Jahre, 3 Monate und 12 Tage |
| `4 Jahre und 3 Monate` | 4 Jahre und 3 Monate |
| `3 Wo.`, `3 Wochen` | 3 Wochen |
| `5 Tg.`, `5 Tage` | 5 Tage |

Eine Zahl ohne Einheit gilt als Jahre. Jede Einheit darf nur einmal vorkommen. Mehrere Angaben können Sie durch Leerzeichen, Komma, `und`, `u.` oder `&` trennen.

## Jünger als und älter als

| Eingabe | Bedeutung |
| --- | --- |
| `unter 4 J.`, `<4` | jünger als 4 Jahre |
| `jünger als 4 J.`, `weniger als 4 J.` | jünger als 4 Jahre |
| `über 70`, `>70` | älter als 70 Jahre |
| `älter als 70 J.`, `mehr als 70 J.` | älter als 70 Jahre |

## Alter ohne genaue Zahl: Kind, Säugling, totgeboren

| Eingabe | Bedeutung |
| --- | --- |
| `Kind` | als Kind gestorben oder genannt |
| `Säugling` | als Säugling |
| `totgeboren`, `Totgeburt` | tot geboren |

:::note[Totgeburt richtig erfassen]
Das Wort im Feld **Alter** kennzeichnet die Geburt nicht als Totgeburt. Wie das geht, steht unter [Totgeburten und Mehrlinge](/famtrace/handbuch/personen/totgeburten-und-mehrlinge/).
:::

## Alter in anderen Sprachen

Famtrace versteht auch Angaben auf Englisch, Französisch, Spanisch, Italienisch und Portugiesisch.

| Eingabe | Bedeutung |
| --- | --- |
| `4 years 3 months`, `4y 3m` | 4 Jahre und 3 Monate |
| `4 ans 3 mois` | 4 Jahre und 3 Monate (französisch) |
| `4 años 3 meses` | 4 Jahre und 3 Monate (spanisch) |
| `4 anni 3 mesi` | 4 Jahre und 3 Monate (italienisch) |
| `under 4`, `over 70` | jünger als 4, älter als 70 Jahre |

## Was passiert mit anderen Angaben?

Angaben wie `ca. 4 J.`, `4,5 J.` oder `fast 4` erkennt Famtrace nicht als Alter. Sie gehen nicht verloren, sondern bleiben als Text stehen, so wie Sie die Angaben getippt haben.

## Wie zeigt Famtrace das Alter an?

Famtrace speichert ein erkanntes Alter in der Schreibweise von GEDCOM, dem üblichen Austauschformat für Stammbaumdaten. Sobald Sie das Feld verlassen, sehen Sie es in der gewählten Form. Aus `4 jahre 3 monate` wird zum Beispiel „4 J. 3 M.“.

1. Öffnen Sie **Einstellungen**, dann **Allgemein**.
2. Wählen Sie bei **Schreibweise für das Alter** entweder **ausgeschrieben (4 J. 3 M.)** oder **GEDCOM (4y 3m)**.

GEDCOM 5.5.1 kennt keine Wochen. Beim [Export](/famtrace/handbuch/gedcom/export/) in dieses Format rechnet Famtrace Wochen in Tage um.
