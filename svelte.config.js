import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// adapter-node produces a standalone Node server (build/index.js) for Cloud Run.
		// It listens on process.env.PORT, which Cloud Run sets automatically.
		adapter: adapter()
	},
	preprocess: vitePreprocess()
};

export default config;
