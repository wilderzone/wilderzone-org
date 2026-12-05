import { vgsOptions } from '#shared/data/vgs';

export default defineEventHandler((event) => {
	setResponseHeaders(event, {
		'Cache-Control': 'public, max-age=3600',
		'Access-Control-Allow-Origin': '*'
	});

	return vgsOptions;
});
