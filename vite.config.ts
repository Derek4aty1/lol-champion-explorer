import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({}),
			// More options available here: https://svelte.dev/docs/kit/adapter-vercel
		})
	]
});
