function envFlag(value: string | undefined, fallback = true): boolean {
	if (value === undefined || value === '') return fallback;
	return !['false', '0', 'off', 'no'].includes(value.trim().toLowerCase());
}

export const features = {
	projectsTab: envFlag(import.meta.env.VITE_SHOW_PROJECTS_TAB),
	blogTab: envFlag(import.meta.env.VITE_SHOW_BLOG_TAB),
	latestActivity: envFlag(import.meta.env.VITE_SHOW_LATEST_ACTIVITY)
};
