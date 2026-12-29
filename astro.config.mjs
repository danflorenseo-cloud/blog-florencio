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
		// Endereços singulares e apelidos antigos das categorias.
		'/categoria/caixa-e-base/': '/categorias/caixa-e-base/',
		'/categoria/preco-sem-desconto/': '/categorias/preco-sem-desconto/',
		'/categoria/marca-que-fica/': '/categorias/marca-que-fica/',
		'/categoria/previsibilidade/': '/categorias/previsibilidade/',
		'/categoria/depois-da-primeira-compra/': '/categorias/depois-da-primeira-compra/',
		'/categoria/bastidor-de-decisao/': '/categorias/bastidor-de-decisao/',
		'/categorias/marca-que-fica-na-cabeca/': '/categorias/marca-que-fica/',
		'/categorias/caixa-base/': '/categorias/caixa-e-base/',
		'/categorias/preco/': '/categorias/preco-sem-desconto/',
		'/categorias/bastidor/': '/categorias/bastidor-de-decisao/',
		// Artigos-modelo do início do projeto, que não existem mais.
		'/blog/first-post/': '/blog/',
		'/blog/second-post/': '/blog/',
		'/blog/third-post/': '/blog/',
		'/blog/markdown-style-guide/': '/blog/',
		'/blog/using-mdx/': '/blog/',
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
