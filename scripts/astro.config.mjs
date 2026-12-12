// Loaded inside the isolated handbook build directory.
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import validateLinks from 'starlight-links-validator';

const read = (file) => JSON.parse(fs.readFileSync(new URL(file, import.meta.url), 'utf8'));
const { site, base, title, description, favicon, social, locales, sidebar } = read('subsite.resolved.json');

export default defineConfig({
	site,
	base,
	outDir: process.env.DOCS_DIST,
	cacheDir: './.astro',
	trailingSlash: 'always',
	redirects: read('redirects.json'),
	integrations: [
		starlight({
			title, description, favicon, social, locales, sidebar,
			defaultLocale: 'zh-cn',
			customCss: ['./landing.css', './handbook.css'],
			plugins: [validateLinks({ errorOnFallbackPages: true, errorOnInconsistentLocale: true })],
		}),
	],
});
