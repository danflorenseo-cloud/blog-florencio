import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './consts';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			category: z.enum(CATEGORY_SLUGS),
			stage: z.enum(['descoberta', 'consideracao', 'decisao']).optional(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// ID do YouTube do episódio, quando existir.
			video: z.string().optional(),
			// Capítulos clicáveis do vídeo: tempo "02:30" ou "1:02:30" e título.
			chapters: z.array(z.object({ time: z.string(), title: z.string() })).optional(),
			// Transcrição editada, em parágrafos separados por linha em branco.
			transcript: z.string().optional(),
			// Palavras-chave para levar a outros artigos (máximo 5).
			tags: z.array(z.string()).max(5).default([]),
			// Rascunhos aparecem só no modo de desenvolvimento.
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };
