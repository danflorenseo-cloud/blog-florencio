// Imagem de capa por categoria. Só imagens de contexto de negócio, sem antes/depois nem depoimento.
import caixa from '../assets/growth-analytics.png';
import preco from '../assets/executive-vision.png';
import marca from '../assets/executive-office.png';
import previsibilidade from '../assets/growth-team-dashboard.png';
import depois from '../assets/team-strategy-1.png';
import bastidor from '../assets/strategy-session.png';

export const CATEGORY_IMAGES: Record<string, ImageMetadata> = {
	'caixa-e-base': caixa,
	'preco-sem-desconto': preco,
	'marca-que-fica': marca,
	previsibilidade,
	'depois-da-primeira-compra': depois,
	'bastidor-de-decisao': bastidor,
};
