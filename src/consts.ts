// Dados globais do blog. Textos marcados como "aprovação pendente" dependem de Danilo.

export const SITE_TITLE = 'Florêncio Consultoria | Blog';
export const SITE_DESCRIPTION =
	'Leituras de Danilo Florêncio sobre aquisição, marca, retenção, LTV e previsibilidade para empresários, gestores e CMOs que já vendem.';
export const SITE_URL = 'https://blog.florencioconsultoria.com.br';
// Site principal da consultoria.
export const MAIN_SITE_URL = 'https://florencioconsultoria.com.br/';

export const AUTHOR = {
	name: 'Danilo Florêncio',
	role: 'Consultor de marketing',
};

// Singular e plural de contagens: contagem(1, 'artigo', 'artigos') -> "1 artigo".
export function contagem(n: number, singular: string, plural: string) {
	return `${n} ${n === 1 ? singular : plural}`;
}

// Datas sempre em português do Brasil, sem depender do idioma do ambiente.
const MESES = [
	'janeiro',
	'fevereiro',
	'março',
	'abril',
	'maio',
	'junho',
	'julho',
	'agosto',
	'setembro',
	'outubro',
	'novembro',
	'dezembro',
];
export function dataPt(date: Date) {
	return `${date.getUTCDate()} de ${MESES[date.getUTCMonth()]} de ${date.getUTCFullYear()}`;
}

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

// Isca de captura por categoria. `url` fica vazia até o material e o link de entrega serem enviados.
export const ISCAS: Record<string, { titulo: string; url: string }> = {
	'caixa-e-base': { titulo: 'Material de Caixa e Base', url: '' },
	'preco-sem-desconto': { titulo: 'Material de Preço sem Desconto', url: '' },
	'marca-que-fica': { titulo: 'Material de Marca que Fica na Cabeça', url: '' },
	previsibilidade: { titulo: 'Material de Previsibilidade', url: '' },
	'depois-da-primeira-compra': { titulo: 'Material de Depois da Primeira Compra', url: '' },
	'bastidor-de-decisao': { titulo: 'Material de Bastidor de Decisão', url: '' },
};

// Mesmo destino do formulário do site principal (planilha Google Apps Script).
export const FORM_ENDPOINT =
	'https://script.google.com/macros/s/AKfycbzBxxP6kjnqQjultNxoPPI1MVOgwrS1dXdYEDYk0efkH2AJhKtJhyJ846BoOPGN8mEY/exec';
// WhatsApp de atendimento.
export const WHATSAPP_NUMBER = '5511940713206';
export const WHATSAPP_DISPLAY = '(11) 94071-3206';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@FlorencioConsultoria';

// Formatos de interesse, iguais aos do site principal.
export const FORMATOS = [
	'Kit Base Fiel',
	'Curso gravado Base Fiel',
	'Diagnóstico Base Fiel',
	'Mentoria Base Fiel para Donos',
	'Consultoria Base Fiel',
	'Repasse SEOK',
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
// Gargalos pelos pilares do método.
export const GARGALOS = [
	'Diferenciação e comparação por preço',
	'Cliente que compra uma vez e some',
	'Falta de previsibilidade',
	'Custo de aquisição subindo',
	'Execução sem prioridade',
];

// Escada de ofertas, na mesma ordem do site principal.
// Kit tem compra direta (checkout Cakto). Diagnóstico e demais pedem aplicação antes do pagamento; o checkout só é enviado após aprovação.
// Curso segue na lista de espera.
export const ESCADA = [
	{
		kicker: 'Entrada',
		nome: 'Kit Base Fiel',
		preco: 'R$ 97',
		texto: 'Material para medir LTV, custo de aquisição e base.',
		cta: 'Comprar agora',
		href: 'https://pay.cakto.com.br/n9z3cmd_1581724',
		nota: 'Parcelado em até 12x, com juros por conta do cliente.',
	},
	{
		kicker: 'Entrada',
		nome: 'Curso gravado Base Fiel',
		preco: 'Preço a confirmar',
		texto: 'Curso gravado em etapas, com ferramentas e suporte limitado, sem live e sem encontro.',
		cta: 'Entrar na lista de espera',
		href: '/captura/caixa-e-base/?formato=Curso%20gravado%20Base%20Fiel',
	},
	{
		kicker: 'Porta seletiva',
		nome: 'Diagnóstico Base Fiel',
		preco: 'R$ 497',
		texto: 'Sessão individual com mapa de gargalos e prioridades de 30, 60 e 90 dias.',
		cta: 'Aplicar para o diagnóstico',
		href: '/#aplicar',
	},
	{
		kicker: 'Direção',
		nome: 'Mentoria de três meses',
		preco: 'Preço a confirmar',
		texto: 'Estratégia junto ao seu time nos três meses, com acompanhamento mensal para validar a execução.',
		cta: 'Aplicar para a mentoria',
		href: '/#aplicar',
	},
	{
		kicker: 'Sistema',
		nome: 'Consultoria Base Fiel',
		preco: 'Paga à parte',
		texto: 'Estratégia para reconstruir o sistema de crescimento. Pode ser dividida com a SEOK.',
		cta: 'Aplicar para a consultoria',
		href: '/#aplicar',
	},
	{
		kicker: 'Repasse',
		nome: 'Repasse SEOK',
		preco: 'Sessão estratégica',
		texto: 'Se a empresa precisar de máquina de execução, levanto a mão para a assessoria da SEOK, em contrato próprio.',
		cta: 'Aplicar para o repasse',
		href: '/#aplicar',
	},
];
