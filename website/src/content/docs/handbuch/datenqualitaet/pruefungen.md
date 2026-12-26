---
title: Prüfungen
description: So finden Sie widersprüchliche Angaben und mögliche Dubletten in Ihrem Projekt.
sidebar:
  order: 1
---

Famtrace prüft Ihre Daten auf Widersprüche, mögliche Dubletten, Medien ohne Verknüpfung und fehlende Mediendateien. Eine Dublette ist ein Eintrag, der doppelt erfasst wurde. Jede Auffälligkeit heißt **Hinweis**. Ein Hinweis ändert nichts an Ihren Daten.

## Wann wird geprüft?

Die Prüfung läuft von selbst nach einem Import und nach Ihren Änderungen. Ob Mediendateien fehlen, sieht Famtrace außerdem beim Öffnen des Projekts und der Seite **Prüfungen** nach. Die Dublettensuche startet erst, wenn Sie kurz nicht mehr bearbeiten. Mit **Alles neu prüfen** starten Sie einen vollständigen Durchlauf.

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

## Hinweise zu Medien

| Hinweis | Bedeutung |
| --- | --- |
| Medium ohne Verknüpfung | Ein Medium ist mit keiner Person, keiner Familie, keinem Ereignis, keinem Ort und keiner Quelle verknüpft. Es ist eine Info. |
| Fehlende Mediendateien | Die Datei eines Mediums wurde auf diesem Rechner nicht gefunden. Weblinks sind ausgenommen. Es ist eine Warnung. |

Gemeint sind Medien, die in Famtrace unter **Medien** stehen. Dateien auf Ihrer Festplatte, zu denen es in Famtrace kein Medium gibt, werden nicht gesucht.

In der Zeile sehen Sie Vorschaubild, Name und Dateipfad, bei Weblinks die Adresse. Sie haben diese Möglichkeiten:

- Ein Klick auf den Namen öffnet das Medium zum Bearbeiten.
- **Löschen** entfernt nach einer Rückfrage nur den Eintrag in Famtrace. Die Datei auf Ihrer Festplatte bleibt erhalten.
- **Ignorieren** blendet den Hinweis aus, wenn das Medium ohne Verknüpfung bleiben soll.

### Fehlende Mediendateien

Die Zeilen und Möglichkeiten sind dieselben. Vor dem Löschen nennt die Rückfrage, wie viele Verknüpfungen mit dem Medium gelöscht werden.

Liegen die Dateien jetzt in einem anderen Ordner, etwa nach einem Umzug auf einen neuen Computer, klicken Sie über der Liste auf **Medienordner festlegen…**. Famtrace sucht die Dateien wie auf der Seite [Medien](/famtrace/handbuch/quellen/medien/) und zeigt, wie viele es gefunden hat. Die gefundenen Medien verschwinden aus der Liste.

## Hinweise zu doppelten Einträgen

- **Mögliche Dublette**: zwei Personen sehen nach derselben Person aus. Siehe [Dubletten zusammenführen](/famtrace/handbuch/datenqualitaet/dubletten/).
- **Ort möglicherweise doppelt**: Orte mit gleicher Schreibweise, zum Beispiel „München“ und „Muenchen“. Liegen ihre Koordinaten mehr als 5 km auseinander, wird nichts gemeldet.
- **Ort mit weniger Ebenen doppelt**: etwa „Ingelheim“ und „Ingelheim, Rheinland-Pfalz“.
- **Quelle möglicherweise doppelt**: gleicher Titel und passender Autor.
- **Registerbegriff möglicherweise doppelt**: gleicher Name im selben Register.
- **Paar hat mehrere Familien**: Zwei Familien desselben Paares gelten nicht als doppelt, wenn eine Scheidung oder Annullierung zwischen den Heiraten liegt. Fehlt die Scheidung oder sind keine Daten eingetragen, bleibt der Hinweis, und Sie können bei einer erneuten Heirat auf **Ignorieren** klicken.

## Assoziationen zuordnen

Wurde beim [Import](/famtrace/handbuch/gedcom/import/) oder unter [Bereinigen](/famtrace/handbuch/datenqualitaet/bereinigen/) „Als Assoziation“ gewählt, steht links ganz oben unter **Nach dem Import** die Gruppe **Assoziation zuordnen**. Jede Zeile ist ein Ereignis, etwa „Pate“, das noch auf die passende Person wartet. Daneben steht der Vorschlag, die Anzahl möglicher Personen oder **Niemand gefunden**.

- Über der Liste lässt sich nach der Ereignisart und nach dem Namen der Person filtern.
- **Zuordnen** in einer Zeile öffnet die Maske bei diesem Eintrag. **Alle durchgehen** beginnt beim ersten.
- Die Maske blättert in der Reihenfolge der Liste. Filtern Sie nach einem Namen, zeigt sie nur diese Einträge. Die Ereignisart können Sie auch in der Maske wechseln.
- Auch der Hinweis auf der Seite der Person führt dorthin.

### Die Maske

Links steht, bei wem das Ereignis eingetragen ist, rechts, bei wem daraus die Verbindung wird. Die Tabelle vergleicht Name, Datum und Ort. **weicht ab** ist nur ein Hinweis und verhindert nichts.

1. Stimmt die vorgeschlagene Person nicht, **Andere Person wählen**. Gibt es mehrere oder keine Vorschläge, zuerst eine Person aus der Liste wählen oder über **Andere Person suchen (Nachname, Vorname)** finden. Ohne Vorschlag steht der Name aus dem Ereignistext schon im Suchfeld, und die Suche startet von selbst.
2. Bei **Verbinden mit** das Ereignis wählen, etwa die Taufe, oder **ohne Ereignis**.
3. Unter **Ergebnis** ist zu sehen, was danach im Lebenslauf steht.
4. Auf **Zuordnen und weiter** klicken oder die Eingabetaste drücken. Das Ereignis entfällt, seine Quellen wandern zur Assoziation.

Weitere Möglichkeiten:

- **Als Ereignis behalten**: Der Eintrag bleibt, wie er ist, und wird nicht mehr vorgeschlagen. Unter **Ignoriert** lässt er sich wiederherstellen.
- **Als Notiz behalten**: Aus dem Ereignis wird eine Notiz bei der Person.
- **Später**: weiter zum nächsten Eintrag. Mit den Pfeiltasten lässt sich blättern.

**Eindeutige übernehmen** ordnet in einem Schritt alle Einträge zu, zu denen genau eine Person mit passendem Ereignis am selben Tag gefunden wurde. Direkt danach lässt sich die Zuordnung mit **Zurücknehmen** rückgängig machen. 
Ein Ereignis mit eigener Notiz, Medien, Ursache, Alter, Religion, Adresse oder anderen Zusatzangaben, die eine Assoziation nicht aufnehmen kann, bleibt ein Ereignis und erscheint nicht in der Prüfung.

## Hinweise bearbeiten

Klicken Sie auf den Namen, um die Person oder Familie zu öffnen und die Angabe zu korrigieren. Bei Hinweisen zu Medien öffnet der Name das Medium selbst. Bei Dubletten gibt es **Vergleichen** oder **Zusammenführen**. Doppelte Orte, Quellen, Register und Familien können Sie mit **Alle durchgehen** nacheinander ansehen. Die Reihenfolge ist dieselbe wie in der Liste, und ein Filter gilt auch dort. Direkt nach dem Zusammenführen bietet Famtrace **Rückgängig** an.

## Hinweis ignorieren und wiederherstellen

Ist eine Angabe richtig, obwohl sie ungewöhnlich ist, klicken Sie auf **Ignorieren**.

So holen Sie einen Hinweis zurück:

1. Klicken Sie links ganz unten auf **Ignoriert**.
2. Klicken Sie beim Hinweis auf **Wiederherstellen**.

## Hinweise filtern und sortieren

- Über den Listen wählen Sie **Alle**, **Personen**, **Familien**, **Orte**, **Quellen**, **Medien** oder **Register**. Die Auswahl erscheint, wenn es Hinweise zu mehreren Arten gibt.
- Mit **Namen filtern…** suchen Sie innerhalb einer Gruppe nach einem Namen.
- Bei **Sortieren:** wählen Sie **Name**, **Ähnlichkeit**, **Abstand** oder **Datum**. **Ähnlichkeit** gibt es bei **Mögliche Dublette** und ist dort vorgewählt, das ähnlichste Paar zuerst. Der Abstand sagt, wie weit die Angabe daneben liegt. Ein zweiter Klick dreht die Reihenfolge um. **Ähnlichkeit**, **Abstand** und **Datum** gibt es nur, wo solche Werte vorhanden sind.

## Weitere Felder

Manche Angaben aus einer GEDCOM-Datei haben in Famtrace kein eigenes Feld. Sie bleiben unverändert unter **Weitere Felder** beim Datensatz erhalten. Die Seite **Prüfungen** zeigt Ihnen, welche das sind. Dafür muss keine Prüfung laufen, und Sie können nichts davon ignorieren.

1. Klicken Sie links auf **Weitere Felder**. Die Zahl daneben sagt, wie viele verschiedene Felder es gibt. Den Eintrag sehen Sie nur, wenn solche Felder vorhanden sind.
2. Klicken Sie auf ein Feld. Die häufigsten stehen oben.
3. Klicken Sie auf einen Eintrag, um die Person, Familie oder Quelle zu öffnen. Angaben zu einem Ereignis stehen bei der Person oder Familie, zu der das Ereignis gehört. Sie sehen die Angabe dort, wenn Sie das Ereignis auf der Personen- oder Familienseite zum Bearbeiten öffnen. Die Felder einer Quelle ändern Sie auf der Seite **Quellen**, wenn Sie die Quelle bearbeiten.

Mit der Auswahl über den Listen schränken Sie auch die Weiteren Felder auf Personen, Familien oder Quellen ein.

### Ein Feld benennen oder ausblenden

Ein kryptisches Kürzel wie `_HTITL` können Sie benennen. Öffnen Sie das Feld und klicken Sie auf **Benennen**, bei einem schon benannten Feld auf **Bearbeiten**. Mit **Ausblenden (Daten bleiben erhalten)** verstecken Sie ein Feld. Es erscheint dann nicht mehr in dieser Liste. Alle benannten Felder finden Sie auch in den **Einstellungen** unter **Eigene Tags** bei **Feld-Tags (Zusatzfelder)**.

### Ein Feld neu zuordnen

Wenn die Angaben eines Felds an eine andere Stelle gehören, ordnen Sie diese in einem Schritt für alle Datensätze neu zu.

1. Öffnen Sie das Feld und klicken Sie auf **Neu zuordnen…**.
2. Kommt das Feld an mehreren Stellen vor, wählen Sie bei **Gilt für** eine davon: Personen, Familien, Ereignisse oder Quellen. Ein Lauf betrifft genau eine Stelle.
3. Wählen Sie das **Ziel**:
   - **Ereignis oder Merkmal** (nur bei Personen und Familien): Aus jeder Angabe wird ein Eintrag der gewählten Art. Datum, Ort und Adresse landen in den passenden Feldern. Was Famtrace nicht zuordnen kann, bleibt als weiteres Feld am Ereignis. Bei den Arten `EVEN` und `FACT` geben Sie zusätzlich eine **Bezeichnung** an.
   - **Festes Textfeld**, zum Beispiel Spitzname, Notizen oder Autor: Notizen werden als neue Zeile angehängt. Alle anderen Felder füllt Famtrace nur, wenn sie leer sind. Angaben mit Unterfeldern bleiben, wo sie sind.
   - **Anderes Feld**: Die Angabe zieht unter ein anderes Kürzel. Steht dort schon etwas, bleiben beide Werte erhalten.
4. Prüfen Sie die Vorschau. Sie zeigt, wie viele Einträge umgestellt werden, wie viele warum unverändert bleiben, und einige Beispiele.
5. Klicken Sie auf **Umstellen** und bestätigen Sie.

Direkt danach können Sie den Lauf mit **Zurücknehmen** rückgängig machen. Später finden Sie ihn unter **Bereinigen** bei **Frühere Läufe**. Wurde ein Datensatz oder ein dabei angelegtes Ereignis seitdem geändert, bleibt beides so, wie es ist. In einem schreibgeschützten Projekt können Sie nichts benennen oder neu zuordnen.
