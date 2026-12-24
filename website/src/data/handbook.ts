/**
 * Gliederung des Handbuchs: Quelle für die Sidebar (astro.config.mjs) und die
 * Übersicht (handbuch/index.mdx). Ein Thema gilt als fertig, sobald die Datei
 * src/content/docs/handbuch/<dir>/<slug>.md oder .mdx existiert.
 */
export interface Chapter {
	title: string;
	dir: string;
	topics: { title: string; slug: string }[];
}

export const chapters: Chapter[] = [
	{
		title: 'Erste Schritte',
		dir: 'erste-schritte',
		topics: [
			{ title: 'Installation', slug: 'installation' },
			{ title: 'Erstes Projekt', slug: 'erstes-projekt' },
			{ title: 'Oberfläche und Schnellwahl', slug: 'oberflaeche' },
			{ title: 'Umstieg von einem anderen Programm', slug: 'umstieg' },
		],
	},
	{
		title: 'Personen und Familien',
		dir: 'personen',
		topics: [
			{ title: 'Personenliste', slug: 'personenliste' },
			{ title: 'Person bearbeiten', slug: 'person-bearbeiten' },
			{ title: 'Lebenslauf und Ereignisse', slug: 'lebenslauf' },
			{ title: 'Partner und Kinder', slug: 'partner-und-kinder' },
			{ title: 'Unbekannte Eltern und uneheliche Kinder', slug: 'unbekannte-eltern' },
			{ title: 'Totgeburten und Mehrlinge', slug: 'totgeburten-und-mehrlinge' },
			{ title: 'Paten und Trauzeugen', slug: 'paten-und-trauzeugen' },
		],
	},
	{
		title: 'Daten und Schreibweisen',
		dir: 'schreibweisen',
		topics: [
			{ title: 'Datum eingeben', slug: 'datum' },
			{ title: 'Alter eingeben', slug: 'alter' },
			{ title: 'Namen', slug: 'namen' },
			{ title: 'Genealogische Zeichen', slug: 'zeichen' },
		],
	},
	{
		title: 'Quellen, Orte und Medien',
		dir: 'quellen',
		topics: [
			{ title: 'Quellen und Zitate', slug: 'quellen-und-zitate' },
			{ title: 'Orte und Karten', slug: 'orte-und-karten' },
			{ title: 'Medien', slug: 'medien' },
			{ title: 'Register', slug: 'register' },
		],
	},
	{
		title: 'GEDCOM',
		dir: 'gedcom',
		topics: [
			{ title: 'Datei importieren', slug: 'import' },
			{ title: 'Datei erneut importieren', slug: 'erneut-importieren' },
			{ title: 'Exportieren', slug: 'export' },
		],
	},
	{
		title: 'Datenqualität',
		dir: 'datenqualitaet',
		topics: [
			{ title: 'Prüfungen', slug: 'pruefungen' },
			{ title: 'Dubletten zusammenführen', slug: 'dubletten' },
			{ title: 'Bereinigen', slug: 'bereinigen' },
			{ title: 'Verlauf', slug: 'verlauf' },
		],
	},
	{
		title: 'Stammbaum und Bücher',
		dir: 'ausgabe',
		topics: [
			{ title: 'Stammbaum und Fächer', slug: 'stammbaum' },
			{ title: 'Familiengruppenblatt', slug: 'familienblatt' },
			{ title: 'Vorfahren- und Nachfahrenbuch', slug: 'vorfahren-und-nachfahrenbuch' },
			{ title: 'Ortsfamilienbuch', slug: 'ortsfamilienbuch' },
			{ title: 'Melderegister', slug: 'melderegister' },
		],
	},
	{
		title: 'Einstellungen und Hilfe',
		dir: 'einstellungen',
		topics: [
			{ title: 'Einstellungen', slug: 'allgemein' },
			{ title: 'Sicherung', slug: 'sicherung' },
			{ title: 'Tastenkürzel', slug: 'tastenkuerzel' },
			{ title: 'Lizenz', slug: 'lizenz' },
			{ title: 'Updates', slug: 'updates' },
			{ title: 'Hilfe bei Problemen', slug: 'probleme' },
		],
	},
];
