// Dados globais do blog. Textos marcados como "aprovação pendente" dependem de Danilo.

export const SITE_TITLE = 'Florencio Consultoria | Blog';
export const SITE_DESCRIPTION =
	'Leituras de Danilo Florencio sobre aquisição, marca, retenção, LTV e previsibilidade para empresários, gestores e CMOs que já vendem.';
export const SITE_URL = 'https://blog.florencioconsultoria.com.br';
// Site principal da consultoria.
export const MAIN_SITE_URL = 'https://florencioconsultoria.com.br/';

// Aprovação pendente: nome, cargo e assinatura final.
export const AUTHOR = {
	name: 'Danilo Florencio',
	role: 'Consultor de marketing',
};

export const CATEGORIES = [
	{
		slug: 'caixa-e-base',
		name: 'Caixa e Base',
		question: 'Quanto a empresa gasta para conquistar cliente e quanto a base devolve?',
	},
	{
		slug: 'preco-sem-desconto',
		name: 'Preço sem Desconto',
		question: 'Por que o cliente compara preço e o que faz ele aceitar valor?',
	},
	{
		slug: 'marca-que-fica',
		name: 'Marca que Fica na Cabeça',
		question: 'Quando o cliente precisa comprar, ele lembra da sua empresa ou do concorrente mais barato?',
	},
	{
		slug: 'previsibilidade',
		name: 'Previsibilidade',
		question: 'A empresa sabe de onde vem a receita do próximo mês ou vive de campanha e urgência?',
	},
	{
		slug: 'depois-da-primeira-compra',
		name: 'Depois da Primeira Compra',
		question: 'O que acontece depois que o cliente compra pela primeira vez?',
	},
	{
		slug: 'bastidor-de-decisao',
		name: 'Bastidor de Decisão',
		question: 'O que um operador enxerga quando abre a caixa-preta de uma empresa?',
	},
] as const;

export const CATEGORY_SLUGS = CATEGORIES.map((c) => c.slug) as [
	(typeof CATEGORIES)[number]['slug'],
	...(typeof CATEGORIES)[number]['slug'][],
];

export function getCategory(slug: string) {
	return CATEGORIES.find((c) => c.slug === slug);
}

// Mesmo destino do formulário do site principal (planilha Google Apps Script).
export const FORM_ENDPOINT =
	'https://script.google.com/macros/s/AKfycbzBxxP6kjnqQjultNxoPPI1MVOgwrS1dXdYEDYk0efkH2AJhKtJhyJ846BoOPGN8mEY/exec';
// WhatsApp de atendimento, o mesmo do site principal.
export const WHATSAPP_NUMBER = '5511940713206';

export const FORMATOS = [
	'Programa Arquitetura de Growth',
	'Auditoria de Tráfego',
	'Arquitetura de CRM',
	'Estratégia de Conteúdo',
	'Entidade de Marca e SEO',
	'Ainda não sei',
];
export const FATURAMENTO = [
	'Até R$ 50 mil',
	'R$ 50-150 mil',
	'R$ 150-500 mil',
	'R$ 500 mil-2 milhões',
	'Acima de R$ 2 milhões',
];
export const INVESTIMENTO = [
	'Ainda não invisto',
	'Até R$ 5 mil',
	'R$ 5-20 mil',
	'R$ 20-50 mil',
	'Acima de R$ 50 mil',
];
export const GARGALOS = [
	'Não sei qual canal dá retorno',
	'Muitos leads, poucas vendas',
	'Poucos leads',
	'CAC alto',
	'Time comercial sem processo',
	'Outro',
];
