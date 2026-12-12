// Post-build checks complement Starlight's link validator, which runs before
// legacy .html aliases are added and does not check language menu options.
import fs from 'node:fs';
import path from 'node:path';

const read = (dir, file) => fs.readFileSync(path.join(dir, file), 'utf8');

function addLegacyRoutes(dist, base, redirects) {
	const routes = JSON.parse(fs.readFileSync(new URL('./legacy-routes.json', import.meta.url), 'utf8'));
	for (const [file, slug] of Object.entries(routes)) {
		const route = `/${slug}/`;
		if (!/^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.html$/.test(file) || !Object.hasOwn(redirects, route)) {
			throw new Error(`Invalid legacy route: ${file} → ${slug}`);
		}
		// Reuse Astro's canonical link, meta refresh and visible fallback link.
		const html = read(dist, `${slug}/index.html`).replace(`<code>${base}${slug}/</code>`, `<code>${base}${file}</code>`);
		const output = path.join(dist, file);
		fs.mkdirSync(path.dirname(output), { recursive: true });
		fs.writeFileSync(output, html, { flag: 'wx' });
		if (!read(dist, file).includes(`url=${redirects[route]}"`)) throw new Error(`Broken redirect: ${file}`);
	}
	return Object.keys(routes).length;
}

export function verifyHandbook(dist, base, locales, redirects) {
	const languages = Object.keys(locales);
	const pages = Object.keys(redirects).length;
	const search = JSON.parse(read(dist, 'pagefind/pagefind-entry.json'));
	const descriptions = new Set();
	const sitemap = read(dist, 'sitemap-0.xml');

	// GitHub Pages serves a single 404.html. Send language switches there
	// to the two real homepages instead of nonexistent translated 404 pages.
	let notFound = read(dist, '404.html');
	if (!notFound.includes('Page not found') || !notFound.includes('找不到这一页') || notFound.includes('此内容为草稿')) {
		throw new Error('Missing bilingual 404 page');
	}
	for (const lang of languages) {
		const home = `${base}${lang}/`;
		notFound = notFound.replaceAll(`${home}404/`, home);
		if (!notFound.includes(`href="${home}"`) || !notFound.includes(`value="${home}"`)) {
			throw new Error(`Missing 404 recovery link: ${home}`);
		}
		if (search.languages[lang]?.page_count !== pages) throw new Error(`Incomplete search index: ${lang}`);
	}
	fs.writeFileSync(path.join(dist, '404.html'), notFound.replaceAll(`${base}404/`, `${base}404.html`));

	for (const [route, target] of Object.entries(redirects)) {
		const old = read(dist, `${route}index.html`);
		if (!old.includes(`url=${target}"`)) throw new Error(`Missing redirect: ${route}`);
		for (const lang of languages) {
			const url = `${base}${lang}${route}`;
			const html = read(dist, `${lang}${route}index.html`);
			if (!html.includes(`<html lang="${locales[lang].lang}"`) || !sitemap.includes(`${url}</loc>`)) {
				throw new Error(`Incorrect page language or missing sitemap entry: ${url}`);
			}
			const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]?.trim();
			if (!description || descriptions.has(description)) throw new Error(`Missing or duplicate description: ${url}`);
			descriptions.add(description);
			for (const other of languages) {
				const option = `${base}${other}${route}`;
				if (!html.includes(`value="${option}"`)) throw new Error(`Missing language option: ${option}`);
			}
			const copy = lang === 'en' ? 'Copy to clipboard' : '复制到剪贴板';
			for (const [button] of html.matchAll(/<button [^>]*data-copied=[^>]*>/g)) {
				if (!button.includes(`title="${copy}"`)) throw new Error(`Wrong copy label: ${url}`);
			}
		}
	}
	const aliases = addLegacyRoutes(dist, base, redirects);
	console.log(`Verified ${pages} language pairs, ${pages} directory redirects and ${aliases} legacy .html redirects.`);
}
