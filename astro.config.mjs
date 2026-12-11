// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	fonts: [
		{
			name: 'Geist',
			cssVariable: '--font-geist',
			provider: fontProviders.google(),
			weights: ['100 900'],
			styles: ['normal', 'italic'],
			subsets: ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext', 'vietnamese'],
			display: 'swap',
			fallbacks: ['system-ui', 'sans-serif'],
		},
	],
});
