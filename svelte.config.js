import netlifyAdapter from '@sveltejs/adapter-netlify';
import nodeAdapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// Netlify sets NETLIFY=true during its builds. Everywhere else (Cloud Run / Docker,
// local `npm run build`) we build a standalone Node server that listens on $PORT.
// Once the site is fully on Cloud Run, remove the Netlify branch, netlify.toml and
// @sveltejs/adapter-netlify.
const adapter = process.env.NETLIFY
	? netlifyAdapter({ edge: false, split: true })
	: nodeAdapter();

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter
	},
	preprocess: vitePreprocess()
};

export default config;
