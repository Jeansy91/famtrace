import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';
import { defineCollection } from 'astro:content';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Eigene UI-Texte: die Such-Oberfläche fällt sonst auf Englisch zurück.
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
