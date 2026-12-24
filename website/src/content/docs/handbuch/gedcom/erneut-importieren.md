---
title: Datei erneut importieren
description: So übernimmst du eine neuere GEDCOM-Datei, ohne deine eigenen Änderungen in Famtrace zu verlieren.
sidebar:
  order: 2
---

Du pflegst deinen Stammbaum noch in einem anderen Programm oder hast eine neuere Fassung bekommen? Dann kannst du die Datei noch einmal importieren. Famtrace legt dabei nicht alles doppelt an, sondern gleicht die neue Datei mit dem früheren Import ab.

## Wie erkennt Famtrace die Datei wieder?

1. Öffne dein Projekt, klicke oben links auf den Projektnamen und dann auf **GEDCOM-Import**.
2. Klicke auf **GEDCOM-Datei auswählen** und wähle die neue `.ged`-Datei.
3. Warte, bis **Prüfe frühere Importe…** verschwunden ist.

Famtrace vergleicht die Personen der Datei mit deinen früheren Importen. Es achtet vor allem auf die Kennungen. Das sind die Nummern, unter denen Personen in der Datei geführt werden. Auch das Ursprungsprogramm und der Dateiname zählen ein wenig.

- Steht dort **Erkannt als Aktualisierung von „…“**, gleicht Famtrace ab.
- Fehlt diese Zeile, behandelt Famtrace die Datei als neuen Import. Personen, die es schon gibt, ordnest du dann im Schritt **Abgleichen** zu, siehe [Datei importieren](/famtrace/handbuch/gedcom/import/).

Die weiteren Schritte sind dieselben wie beim ersten Import. Die Übersicht der Medien im Schritt **Prüfen** gibt es beim Abgleich nicht.

:::caution[Ohne Rückfrage, wenn nichts zu entscheiden ist]
Widerspricht sich nichts und gibt es keine Hinweise, wendet Famtrace den Abgleich sofort an. Du kannst ihn danach noch [zurücknehmen](#import-zurücknehmen).
:::

## Was wird ohne Rückfrage übernommen?

Famtrace merkt sich, was beim letzten Import in der Datei stand. So kann es unterscheiden, wer etwas geändert hat.

- Nur die Datei hat etwas geändert: Die Änderung wird übernommen. Das gilt auch für neue und entfernte Ereignisse.
- Nur du hast etwas geändert: Deine Angabe bleibt.
- Neue Personen, Familien und Quellen werden angelegt.
- Von dir gelöschte Datensätze bleiben gelöscht, solange die Datei sie nicht geändert hat.

## Wann fragt Famtrace nach?

Im Schritt **Abgleichen** erscheinen nur Angaben, die du entscheiden musst. Das ist vor allem in diesen Fällen so:

- Du und die Datei habt dieselbe Angabe unterschiedlich geändert.
- Die Datei hat ein Ereignis entfernt, das du geändert hast.
- Die Datei hat etwas geändert, das du gelöscht hast, oder sie verweist auf einen gelöschten Datensatz.
- Bei einem Datensatz fehlt ein Ereignis und ein anderes ist neu. Vielleicht wurde nur eines stark geändert.
- Die Angabe stammt von einer Dublette, die du zusammengeführt hast.

## Abweichungen entscheiden

Du siehst einen Datensatz nach dem anderen. Links unter **Aktuell in Famtrace** steht dein Stand, rechts unter **Neu aus der Datei** der Stand der Datei.

1. Wähle in jeder Zeile **Aktuell** oder **Neu**. Bei manchen Zeilen gibt es auch **Beide**. Meist ist **Aktuell** schon vorgewählt, also prüfe jede Zeile.
2. Klicke auf **Bestätigen und weiter**.
3. Klicke beim letzten Datensatz auf **Abgleich anwenden**.

Mit den Tasten A, N und B wählst du ebenfalls aus. Die Pfeiltasten wechseln Zeile und Datensatz. Unter **Für alle übrigen …** kannst du mit **Aktuell behalten** oder **Neu übernehmen** viele Zeilen auf einmal entscheiden. Manche Fälle musst du trotzdem einzeln ansehen.

Bleibt bei einem Datensatz etwas offen, wird dieser Datensatz gar nicht geändert. Famtrace hält ihn auch zurück, wenn dabei zum Beispiel Medien oder Beziehungen verloren gingen. Beim nächsten Abgleich erscheint er wieder.

Unter **Hinweise und Vorschau** findest du Zahlen zum Abgleich und das Protokoll.

:::caution[Datei neu nummeriert]
Meldet Famtrace, die Datei scheine neu nummeriert zu sein, prüfe zuerst, ob es wirklich die richtige Datei ist.
:::

## Was passiert mit Personen, die in der Datei fehlen?

Famtrace löscht sie nicht. Fehlt ein ganzer Datensatz in der Datei, siehst du den Hinweis **In der Datei entfernt**. Willst du ihn nicht mehr haben, lösche ihn selbst.

## Bilder und Dokumente beim erneuten Import

- Famtrace sucht die Dateien im Ordner der `.ged`-Datei und darunter.
- Neue Verknüpfungen aus der Datei werden ergänzt.
- Eine Verknüpfung, die du gelöscht hast, kommt nicht zurück, wenn sie schon beim letzten Import in der Datei stand.
- Ein Porträt aus der Datei wird bei einer vorhandenen Person nur gesetzt, wenn sie noch keines hat.

Nicht gefundene Dateien suchst du später in der Medienliste über **Medienordner festlegen…**, siehe [Medien](/famtrace/handbuch/quellen/medien/).

## Import zurücknehmen

Zurücknehmen kannst du den letzten Import. Das ist ein neuer Import, ein Abgleich oder das Entfernen eines früheren Imports.

1. Klicke oben links auf den Projektnamen und dann auf **GEDCOM-Import**.
2. Klicke unter **Letzter Import** auf **Zurücknehmen**.
3. Bestätige mit **Zurücknehmen**.

Es gibt nur diesen einen Schritt zurück.

:::caution[Spätere Änderungen gehen verloren]
Famtrace stellt den Stand von vor dem Import wieder her. Alles, was du seitdem bearbeitet hast, ist dann weg.
:::

## Frühere Importe entfernen

Unter **Frühere Importe** steht jede importierte Datei mit Datum und Anzahl der Datensätze. Eine Datei und ihre späteren Aktualisierungen bilden einen Eintrag.

1. Klicke beim Eintrag auf **Entfernen**.
2. Lies die Rückfrage und bestätige mit **Entfernen**.

Gelöscht werden die Personen, Familien und Quellen, die dieser Import neu angelegt hat, auch wenn du sie seitdem bearbeitet hast. Datensätze bleiben erhalten, wenn sie schon vorher im Projekt waren oder auch zu einem anderen Import gehören. Auch Orte und Registereinträge bleiben. Das Entfernen kannst du unter **Letzter Import** zurücknehmen.
