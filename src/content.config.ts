import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Books — published book translations
const books = defineCollection({
	loader: glob({ base: './src/content/books', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			kind: z.string().optional(),
			autor: z.string().optional(),
			jahr: z.number(),
			verlag: z.string().optional(),
			status: z.string().optional(),
			sprache: z.string().optional(),
			description: z.string().optional(),
			cover: z.optional(image()),
		}),
});

// Research — scholarly editions and research projects
const research = defineCollection({
	loader: glob({ base: './src/content/research', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			kind: z.string().optional(),
			autor: z.string().optional(),
			jahr: z.number().optional(),
			verlag: z.string().optional(),
			status: z.string().optional(),
			description: z.string().optional(),
			url: z.string().optional(),
			cover: z.optional(image()),
		}),
});

// Blog — essays, translation criticism, poetry and notes
const texte = defineCollection({
	loader: glob({ base: './src/content/texte', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		pubDate: z.coerce.date(),
		rubrik: z.string().optional(),
		tags: z.array(z.string()).optional(),
		sprache: z.string().optional(),
		description: z.string().optional(),
		draft: z.boolean().optional(),
	}),
});

const interviews = defineCollection({
	loader: glob({ base: './src/content/interviews', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		pubDate: z.coerce.date(),
		medium: z.string().optional(),
		interviewer: z.string().optional(),
		url: z.string().optional(),
		description: z.string().optional(),
		ogImage: z.string().optional(),
	}),
});

const aktuelles = defineCollection({
	loader: glob({ base: './src/content/aktuelles', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		pubDate: z.coerce.date(),
		datum: z.coerce.date().optional(),
		datumBis: z.coerce.date().optional(),
		ort: z.string().optional(),
		url: z.string().optional(),
		description: z.string().optional(),
	}),
});

// Seminar "Philosophie der Digitalität" (WS 2026/27) — one file per session.
// Texts are listed by title only (the reader goes to participants by mail);
// `link` is set only where the text is freely available from its publisher.
const sitzungen = defineCollection({
	loader: glob({ base: './src/content/sitzungen', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		nr: z.number(),
		datum: z.coerce.date(),
		// date not fixed yet: the pages show "Termin folgt"; `datum` then only orders the session and sets its release
		termin_folgt: z.boolean().optional(),
		titel: z.string(),
		kurz: z.string(),
		leitfrage: z.string(),
		markierung: z.string().optional(),
		// button to the anonymous card pad (worker/karten.ts); shown only while the pad is open
		pad: z.boolean().optional(),
		texte: z
			.array(
				z.object({
					angabe: z.string(),
					seiten: z.string().optional(),
					link: z.string().url().optional(),
					// public-domain or openly licensed texts only, served from public/teaching/digitalitaet/texte/
					pdf: z.string().optional(),
					lizenz: z.string().optional(),
					folgt: z.boolean().optional(),
					// not in the reader; the PDF goes to participants by mail
					mail: z.boolean().optional(),
				}),
			)
			.default([]),
		videos: z
			.array(
				z.object({
					youtube: z.string(),
					titel: z.string(),
					person: z.string(),
					quelle: z.string(),
					datum: z.coerce.date(),
					dauer: z.string(),
					sprache: z.string().default('EN'),
					kapitel: z
						.array(z.object({ zeit: z.string(), titel: z.string(), frage: z.string().optional() }))
						.default([]),
					fragen: z.array(z.string()).default([]),
				}),
			)
			.default([]),
		zitat: z
			.object({ text: z.string(), quelle: z.string(), uebersetzung: z.string().optional() })
			.optional(),
		// guest of the session: short profile and links to the person
		gast: z
			.object({
				name: z.string(),
				rolle: z.string(),
				text: z.string(),
				links: z.array(z.object({ titel: z.string(), url: z.string().url() })).default([]),
			})
			.optional(),
		// further reading, not in the reader: links only
		weiterlesen: z
			.array(z.object({ angabe: z.string(), link: z.string().url(), notiz: z.string().optional() }))
			.default([]),
	}),
});

export const collections = { books, research, texte, interviews, aktuelles, sitzungen };
