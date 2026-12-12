// Build from mgmt with: node scripts/build-docs.mjs [path-to-shared-engine]
// The shared checkout supplies the normal Markdown converter, dependencies and branding.
// All generated inputs, Astro configuration and output belong to this subsite.
import { verifyHandbook } from './verify-docs.mjs';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const engine = path.resolve(process.argv[2] ?? path.join(root, '../airdb-wiki.github.io'));
const { prepareSubsite } = await import(pathToFileURL(path.join(engine, 'engine/prepare-subsite.mjs')));
const config = JSON.parse(fs.readFileSync(path.join(root, 'docs.json'), 'utf8'));
const zh = config.rootLocalePath;
if (zh !== 'zh-cn' || config.docsDir !== 'docs' || !config.locales.en) {
	throw new Error('The handbook expects docs/ for Chinese sources and docs/en/ for English.');
}
const locales = { [zh]: config.locales.root, en: config.locales.en };
const temp = path.join(root, '.temp');
fs.mkdirSync(temp, { recursive: true });
const workspace = fs.mkdtempSync(path.join(temp, 'handbook-'));

try {
	// Give the shared converter two complete language trees so its normal
	// relative link rewriting keeps readers in the selected language.
	const source = path.join(workspace, 'input');
	const build = path.join(workspace, 'astro');
	const docs = path.join(root, config.docsDir);
	const localized = path.join(source, config.docsDir);
	const chinese = path.join(localized, zh);
	const english = path.join(localized, 'en');
	fs.cpSync(docs, chinese, { recursive: true, filter: (src) => src !== path.join(docs, 'en') });
	fs.cpSync(path.join(docs, 'en'), english, { recursive: true });
	fs.cpSync(path.join(docs, 'assets'), path.join(localized, 'assets'), { recursive: true });
	const homepage = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
	fs.writeFileSync(path.join(chinese, 'index.md'), homepage.replaceAll('](docs/', ']('));
	fs.writeFileSync(path.join(source, 'docs.json'), JSON.stringify({ ...config, locales }));

	const redirects = {};
	const articles = new Set();
	for (const file of fs.readdirSync(chinese, { recursive: true })) {
		if (!file.endsWith('.md')) continue;
		if (!fs.existsSync(path.join(english, file))) throw new Error(`Missing English page: ${file}`);
		const slug = file.split(path.sep).join('/').replace(/\.md$/, '').replace(/(^|\/)index$/, '');
		const legacy = slug ? `/${slug}/` : '/';
		redirects[legacy] = `${config.base}${zh}${legacy}`;
		if (slug) articles.add(slug);
	}
	for (const file of fs.readdirSync(english, { recursive: true })) {
		if (file.endsWith('.md') && !fs.existsSync(path.join(chinese, file))) {
			throw new Error(`Missing Chinese page: ${file}`);
		}
	}
	for (const group of config.sidebar) {
		if (!group.translations?.en) throw new Error(`Missing English label: ${group.label}`);
		for (const item of group.items ?? []) {
			if (!item.translations?.en || !articles.delete(item.slug)) {
				throw new Error(`Missing label, duplicate or unknown article: ${item.slug}`);
			}
		}
	}
	if (articles.size) throw new Error(`Missing sidebar entries: ${[...articles].join(', ')}`);

	prepareSubsite({ engineRoot: engine, sourceDir: source, workDir: build });
	fs.writeFileSync(path.join(build, 'redirects.json'), JSON.stringify(redirects));
	for (const file of ['astro.config.mjs', 'handbook.css']) {
		fs.copyFileSync(path.join(root, 'scripts', file), path.join(build, file));
	}
	fs.copyFileSync(path.join(engine, 'src/assets/landing.css'), path.join(build, 'landing.css'));
	// Supply English UI strings that otherwise inherit the Chinese default.
	fs.copyFileSync(path.join(root, 'scripts/content.config.ts'), path.join(build, 'src/content.config.ts'));
	const notFound = fs.readFileSync(path.join(root, 'scripts/404.md'), 'utf8');
	fs.writeFileSync(path.join(build, 'src/content/docs/404.md'), notFound.replaceAll('{{base}}', config.base));
	const i18n = path.join(build, 'src/content/i18n');
	fs.mkdirSync(i18n, { recursive: true });
	fs.copyFileSync(path.join(root, 'scripts/en.json'), path.join(i18n, 'en.json'));
	const modules = path.join(engine, 'node_modules');
	fs.symlinkSync(modules, path.join(build, 'node_modules'), 'junction');
	const result = spawnSync(path.join(modules, '.bin/astro'), ['build'], {
		cwd: build,
		stdio: 'inherit',
		env: { ...process.env, DOCS_DIST: path.join(root, 'dist') },
	});
	if (result.error) throw result.error;
	if (result.status !== 0) throw new Error('Handbook build failed');
	verifyHandbook(path.join(root, 'dist'), config.base, locales, redirects);
} finally {
	fs.rmSync(workspace, { force: true, recursive: true });
}
