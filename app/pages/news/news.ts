export interface NewsItem {
	id: string;
	title: string;
	date: string;
	image: string;
	link: string;
	description: string;
}

const cdn = 'https://cdn.wilderzone.org/news';

export const feed = `${cdn}/feed.json`;

export function image(name: string): string {
	return `${cdn}/assets/${name}`;
}
