import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	STORYBLOK_DELIVERY_API_TOKEN: {
		description: 'Storyblok public delivery token',
		schema: (value) => value || undefined
	}
});
