// Biblioteca de vídeos do YouTube, organizada pela decisão (categoria).
// Cada item: id do vídeo (o trecho após "v=" ou o código depois de "youtu.be/"), título e categoria.
// Exemplo: { id: 'dQw4w9WgXcQ', titulo: 'Como medir LTV', categoria: 'caixa-e-base', descricao: 'Uma frase.' }
export interface VideoBiblioteca {
	id: string;
	titulo: string;
	categoria: string;
	descricao?: string;
}

export const VIDEOS: VideoBiblioteca[] = [];
