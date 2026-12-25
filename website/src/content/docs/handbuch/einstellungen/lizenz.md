---
title: Lizenz
description: Was die freie Version kann, wann ein Projekt schreibgeschützt ist und wie Sie einen Lizenzschlüssel verwalten.
sidebar:
  order: 4
---

## Freie Version: Was geht ohne Lizenz?

Ohne Lizenz bearbeiten Sie Projekte mit bis zu 250 Personen. Bei 250 Personen können Sie keine weitere anlegen.

Hat ein Projekt mehr als 250 Personen, zum Beispiel nach einem [GEDCOM-Import](/famtrace/handbuch/gedcom/import/), ist es schreibgeschützt.

## Projekt ist schreibgeschützt: Was bedeutet das?

Oben erscheint ein Hinweis, der mit **Schreibgeschützt** beginnt. Daneben führt der Knopf **Lizenz** direkt zu den Einstellungen.

- Sie können weiterhin lesen, suchen, den Stammbaum ansehen, Berichte nutzen und als GEDCOM exportieren.
- Sie können das Projekt [sichern und eine Sicherung wiederherstellen](/famtrace/handbuch/einstellungen/sicherung/).
- Sie können nichts ändern. Knöpfe zum Anlegen, Ändern und Löschen sind ausgeblendet.

Ihre Daten bleiben erhalten. Mit einem gültigen Schlüssel können Sie das Projekt wieder bearbeiten.

## Lizenzschlüssel eintragen

1. Öffnen Sie **Einstellungen**, dann **Lizenz**. Sie können auch unten in der Seitenleiste auf den Lizenzstand klicken, etwa **Freie Version**.
2. Fügen Sie den vollständigen Schlüssel in das Feld **Lizenzschlüssel** ein. Er beginnt mit `FT2-`, ein älterer Schlüssel mit `FT1-`.
3. Famtrace prüft ihn schon beim Eingeben und zeigt **Inhaber**, **E-Mail** und **Gültig bis**, bei einem älteren Schlüssel mit `FT1-` **Updates bis**.
4. Klicken Sie auf **Aktivieren**.

Die Lizenz wird auf Ihrem Computer gespeichert und gilt dort für alle Projekte.

## Umfang: Für wie viele Rechner gilt die Lizenz?

Es gibt Lizenzen für 1, 3 oder 5 Rechner. Bei einem Schlüssel mit `FT2-` steht unter **Umfang**, für wie viele Sie ihn erworben haben. Tragen Sie auf jedem dieser Rechner denselben Schlüssel ein, auch nach einem Wechsel des Computers. Famtrace prüft die Zahl nicht und überträgt nichts.

## Gültig bis: Wie lange gilt die Lizenz?

Eine Lizenz mit `FT2-` gilt bis zu dem Tag unter **Gültig bis**, dieser Tag zählt mit. Üblich ist ein Jahr. In den letzten 30 Tagen stehen die Resttage dahinter, in der Seitenleiste und auf dem Startbildschirm etwa **Lizenz, noch 12 Tage**. Am letzten Tag steht dort **endet heute**.

## Was passiert nach dem Enddatum?

Famtrace läuft als [freie Version](#freie-version-was-geht-ohne-lizenz). In den Einstellungen steht **Abgelaufen**. Ihre Projekte bleiben unverändert und lesbar, auch der GEDCOM-Export geht weiter. Für den vollen Umfang tragen Sie einen neuen Schlüssel ein.

## Testlizenz

Mit einer Testlizenz probieren Sie den vollen Umfang 14 Tage lang aus, gerechnet ab dem Tag der Ausstellung. Die Einstellungen zeigen **Testlizenz** und die Resttage, die Seitenleiste etwa **Testlizenz, noch 12 Tage**. Danach gilt dasselbe wie [nach dem Enddatum](#was-passiert-nach-dem-enddatum).

## Uhr prüfen: Was bedeutet das?

Famtrace vergleicht das Enddatum mit dem Datum Ihres Computers und merkt sich dafür auf dem Computer den letzten Tag, an dem es lief. Liegt das Datum mehr als einen Tag davor, steht in den Einstellungen **Uhr prüfen** und Famtrace läuft als freie Version. Stellen Sie Datum und Uhrzeit richtig. Die Lizenz gilt dann wieder, ohne neues Eintragen.

## Ältere Schlüssel mit FT1

Ein Schlüssel mit `FT1-` endet nicht. Unter **Updates bis** steht, bis wann neue Versionen dazugehören. Versionen, die bis zu diesem Tag erschienen sind, können Sie voll nutzen, auch danach. Eine spätere Version läuft als freie Version, in den Einstellungen steht dann **Verlängerung nötig**. Vor dem Installieren eines solchen Updates warnt Sie Famtrace, siehe [Updates](/famtrace/handbuch/einstellungen/updates/).

## Lizenz ersetzen, zum Beispiel nach einer Verlängerung

1. Öffnen Sie **Einstellungen**, dann **Lizenz**.
2. Klicken Sie auf **Lizenz ersetzen**.
3. Fügen Sie den Schlüssel bei **Neuer Lizenzschlüssel** ein.
4. Klicken Sie auf **Ersetzen**.

Der bisherige Schlüssel bleibt, bis Sie einen gültigen neuen übernommen haben.

## Lizenz entfernen

1. Öffnen Sie **Einstellungen**, dann **Lizenz**.
2. Klicken Sie auf **Lizenz entfernen** und bestätigen Sie.

Danach läuft Famtrace als freie Version. Ihre Projekte werden nicht verändert. Bewahren Sie den Schlüssel auf, wenn Sie ihn später wieder brauchen.

## Schlüssel wird nicht angenommen

- **Schlüssel ungültig. Bitte vollständig einfügen.** Kopieren Sie den ganzen Schlüssel noch einmal.
- **Updates enden vor dieser Version. Lizenz verlängern.** Der Schlüssel ist für diese Version zu alt.
- **Lizenz gesperrt.** Diesen Schlüssel nimmt Famtrace nicht an.
- **Dieser Schlüssel ist abgelaufen. Sie brauchen einen neuen Schlüssel.** Das Enddatum ist vorbei.
- **Der Testzeitraum ist abgelaufen. Sie brauchen eine Lizenz.** Die Testlizenz ist vorbei.
- **Das Datum Ihres Rechners liegt in der Vergangenheit.** Siehe [Uhr prüfen](#uhr-prüfen-was-bedeutet-das).
- **Dieser Schlüssel ist bereits aktiv.** Sie müssen nichts tun.
