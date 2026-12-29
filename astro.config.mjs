// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.florencioconsultoria.com.br',
	integrations: [mdx(), sitemap()],
	// Endereços intuitivos que levam às páginas reais.
	redirects: {
		'/artigos/': '/blog/',
		'/categoria/': '/categorias/',
		'/termos/': '/privacidade/#termos',
		'/termos-de-uso/': '/privacidade/#termos',
		'/politica-de-privacidade/': '/privacidade/',
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
