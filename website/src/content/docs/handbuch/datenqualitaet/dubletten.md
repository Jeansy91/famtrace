---
title: Dubletten zusammenführen
description: So gehen Sie mögliche doppelte Personen durch und führen sie zu einer zusammen.
sidebar:
  order: 2
---

Eine Dublette ist eine Person, die zweimal in Ihrem Projekt steht. Famtrace schlägt mögliche Paare vor. Ob es wirklich dieselbe Person ist, entscheiden Sie.

## Dubletten durchgehen

1. Klicken Sie in der Seitenleiste auf **Prüfungen**.
2. Wählen Sie links **Mögliche Dublette**.
3. Klicken Sie auf **Dubletten durchgehen**.

Sie sehen ein Paar nach dem anderen, in derselben Reihenfolge wie in der Übersicht. Dort steht anfangs das ähnlichste Paar oben. Haben Sie dort nach einem Namen oder nach der Art gefiltert, blättern Sie nur durch diese Paare. Die Prozentzahl sagt, wie sehr sich die beiden ähneln. Klicken Sie bei einem Hinweis auf **Vergleichen**, beginnen Sie bei diesem Paar.

![Zwei ähnliche Personen im Vergleich mit der Wahl Links, Rechts oder Beide je Zeile](../../../../assets/handbook/dubletten.png)

## Zwei selbst gewählte Personen vergleichen

Sie müssen nicht auf einen Vorschlag warten. Kreuzen Sie in der [Personenliste](/famtrace/handbuch/personen/personenliste/) genau zwei Personen an und klicken Sie auf **Zusammenführen**. Sie sehen dann nur dieses Paar. Nach dem Abschluss führt Sie **Zur Personenliste** zurück.

**Keine Dublette** erscheint hier nur, wenn Famtrace das Paar auch selbst vorschlägt.

## Wer bleibt erhalten?

Links steht die Person unter **Bleibt**, rechts die Person unter **Geht auf**. Die rechte Person wird in die linke aufgenommen und danach gelöscht. Mit **tauschen** wechseln Sie die Rollen. Dabei beginnt die Auswahl für dieses Paar von vorn.

## Links, Rechts oder Beide

In jeder Zeile wählen Sie, was übernommen wird. Famtrace schlägt etwas vor.

- **Links** behält den Wert der bleibenden Person.
- **Rechts** übernimmt den Wert der anderen Person.
- **Beide** behält beides. Ein anderer Name wird als weiterer Name gespeichert, eine Notiz wird angehängt.

Wählen Sie eine leere Seite, verwerfen Sie den anderen Wert. Hat nur eine Person ein Ereignis, fällt es dann weg. Eltern, Partner und Kinder legt Famtrace selbst zusammen. Das steht unter **Wird automatisch zusammengelegt**.

Mit den Tasten L, R und B wählen Sie aus. Die Pfeiltasten nach oben und unten wechseln die Zeile, nach links und rechts das Paar.

## Text verschieben oder bearbeiten

Notizen, Beschreibungen und Ursachen können Sie vor dem Zusammenführen ändern.

1. Klicken Sie am Wert auf **⋯** oder mit der rechten Maustaste darauf.
2. Wählen Sie unter **Verschieben nach** ein Zielfeld, zum Beispiel die Notiz der Geburt. Oder wählen Sie **Text bearbeiten …** und danach **Übernehmen**.

Mit **zurück** machen Sie das Verschieben rückgängig, mit **zurücksetzen** die Bearbeitung.

## Paar abschließen

- **Zusammenführen und weiter**: führt nach einer Rückfrage zusammen.
- **Keine Dublette**: Famtrace schlägt das Paar nicht mehr vor. Sie können es unter [Prüfungen](/famtrace/handbuch/datenqualitaet/pruefungen/) wiederherstellen.
- **Später prüfen**: geht zum nächsten Paar.

Manche Paare lassen sich nicht zusammenführen. Das gilt, wenn beide Partner in einer Familie sind oder eine Person Vorfahr der anderen ist. Warnungen, etwa bei verschiedenem Geschlecht, sollten Sie genau prüfen.

## Zusammenführen rückgängig machen

Direkt danach erscheint ein Hinweis mit **Rückgängig**. Sie finden ihn auch auf der Seite der Person, die geblieben ist. Die gelöschte Person kommt dann wieder.

:::caution[Grenzen der Rücknahme]
- Zurücknehmen können Sie immer nur die neueste Zusammenführung von Personen. Danach ist die vorherige an der Reihe. Famtrace merkt sich die letzten drei.
- Haben Sie seitdem etwas bearbeitet, das die Zusammenführung verändert hat, geht die Rücknahme nicht mehr.

Prüfen Sie das Ergebnis deshalb gleich, bevor Sie an diesen Personen weiterarbeiten.
:::

## Weniger oder mehr Vorschläge: die Schwelle

Öffnen Sie **Einstellungen**, dann **Prüfungen**. Bei **Mögliche Dubletten anzeigen ab** wählen Sie einen Wert von 50 % bis 95 %. Vorgewählt ist 50 %. Ein höherer Wert zeigt weniger, aber sicherere Treffer.

## Ähnlich klingende Namen: Phonetik

Phonetische Verfahren vergleichen Namen nach ihrem Klang. Im selben Bereich wählen Sie, welche Famtrace nutzt:

- **Kölner Phonetik**: deutsche Schreibweisen wie Meyer und Maier.
- **Daitch-Mokotoff**: mittel- und osteuropäische sowie jiddische Namen.
- **Double Metaphone**: englische und gängige romanische Namen.
- **Beider-Morse**: gute Treffer über Sprachen hinweg, aber deutlich langsamer.

Mehr Verfahren finden mehr Paare, die Prüfung dauert dann länger.

## Namensvarianten

Mit **Namensvarianten berücksichtigen** erkennt Famtrace auch Kurzformen und lateinische oder weibliche Formen, etwa Hans und Johann oder Molitor und Müller. **Sprachübergreifende Namensvarianten** setzt zusätzlich Namen wie Johann, Jean und Giovanni gleich. Das ist anfangs aus, weil es auch verschiedene Personen verbinden kann.
