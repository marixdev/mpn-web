// The latest release and the changelog of Mini Panel, read from GitHub when the site is built. Both pages that use them
// also fetch again in the browser, so the site shows a release made after the last build.

export const REPO = 'marixdev/mini-panel';
export const RELEASES_URL = `https://api.github.com/repos/${REPO}/releases/latest`;

// The changelog in each language of the site. English is the original in the repository root (CHANGELOG.md, the release
// notes come from it); the translations are in its translations/ folder (translations/CHANGELOG.<code>.md).
import { LOCALES } from './locales';

export function changelogFile(lang: string): string {
	const code = LOCALES.find((l) => l.lang === lang)?.changelog ?? 'en';
	return code === 'en' ? 'CHANGELOG.md' : `translations/CHANGELOG.${code}.md`;
}

function changelogUrl(lang: string, ref: string): string {
	return `https://raw.githubusercontent.com/${REPO}/${ref}/${changelogFile(lang)}`;
}

function changelogPageUrl(lang: string, ref: string): string {
	return `https://github.com/${REPO}/blob/${ref}/${changelogFile(lang)}`;
}

const SEMVER = /^\d+\.\d+\.\d+$/;
let versionPromise: Promise<string | undefined> | undefined;

// latestVersion returns the version of the latest GitHub release ("1.1.1"), or undefined when GitHub cannot be reached
// at build time. A GITHUB_TOKEN in the environment raises the API limit for builds that run often.
export function latestVersion(): Promise<string | undefined> {
	versionPromise ??= (async () => {
		try {
			const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
			if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
			const r = await fetch(RELEASES_URL, { headers, signal: AbortSignal.timeout(10000) });
			if (!r.ok) throw new Error(`HTTP ${r.status}`);
			const v = String((await r.json()).tag_name ?? '').replace(/^v/, '');
			return SEMVER.test(v) ? v : undefined;
		} catch (e) {
			console.warn(`[release] could not read the latest release: ${(e as Error).message}`);
			return undefined;
		}
	})();
	return versionPromise;
}

const changelogCache = new Map<string, Promise<string | undefined>>();

function changelogAt(url: string): Promise<string | undefined> {
	let pending = changelogCache.get(url);
	if (!pending) {
		pending = (async () => {
			try {
				const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
				return response.ok ? await response.text() : undefined;
			} catch (error) {
				console.warn(`[release] could not read ${url}: ${(error as Error).message}`);
				return undefined;
			}
		})();
		changelogCache.set(url, pending);
	}
	return pending;
}

// Prefer maintained notes when they already include the current release. Newly published tags
// can be ahead of main, and translations may reach main after the English release notes.
export async function changelog(lang: string) {
	const version = await latestVersion();
	const candidates = [{ lang, ref: 'main' }];
	if (version) {
		candidates.push({ lang, ref: `v${version}` });
		if (lang !== 'en') candidates.push({ lang: 'en', ref: `v${version}` });
	}
	const sources = await Promise.all(candidates.map(async ({ lang, ref }) => {
		const url = changelogUrl(lang, ref);
		return { url, page: changelogPageUrl(lang, ref), file: changelogFile(lang).split('/').pop()!, text: await changelogAt(url) };
	}));
	return sources.find(({ text }) => text && (!version || text.split(/\r?\n/).some((line) => line.startsWith(`## [${version}]`))))
		?? sources.find(({ text }) => text)
		?? sources[0];
}
