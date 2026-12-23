import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { chapters } from './src/data/handbook.ts';

/** Leere Kapitel bleiben aus der Sidebar, damit keine Überschrift ohne Inhalt erscheint. */
function hasPages(dir) {
	const path = fileURLToPath(new URL(`./src/content/docs/handbuch/${dir}/`, import.meta.url));
	return existsSync(path) && readdirSync(path, { recursive: true }).some((f) => /\.mdx?$/.test(f));
}

export default defineConfig({
	site: 'https://jeansy91.github.io',
	base: '/famtrace',
	integrations: [
		starlight({
			title: 'Famtrace',
			logo: { src: './src/assets/logo.svg' },
			favicon: '/favicon.svg',
			// Weitere Sprache später: z. B. en: { label: 'English', lang: 'en' }
			defaultLocale: 'root',
			locales: { root: { label: 'Deutsch', lang: 'de' } },
			customCss: [
				'@fontsource-variable/newsreader/wght.css',
				'@fontsource-variable/ibm-plex-sans/wght.css',
				'./src/styles/marks.css',
				'./src/styles/starlight.css',
			],
			sidebar: [
				{ label: 'Startseite', link: '/' },
				{ slug: 'handbuch' },
				...chapters
					.filter((c) => hasPages(c.dir))
					.map((c) => ({
						label: c.title,
						items: [{ autogenerate: { directory: `handbuch/${c.dir}` } }],
					})),
			],
		}),
	],
});
