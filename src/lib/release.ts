// The latest release and the changelog of Mini Panel, read from GitHub when the site is built. Both pages that use them
// also fetch again in the browser, so the site shows a release made after the last build.

export const REPO = 'marixdev/mini-panel';
export const RELEASES_URL = `https://api.github.com/repos/${REPO}/releases/latest`;

// The changelog in each language of the site. From 1.2.0 English is the original in the repository (CHANGELOG.md, the
// release notes come from it); Vietnamese and Chinese are its translations, kept beside it.
export const CHANGELOG_FILES: Record<string, string> = {
	vi: 'CHANGELOG.vi.md',
	en: 'CHANGELOG.md',
	'zh-CN': 'CHANGELOG.zh.md',
};

export function changelogUrl(lang: string): string {
	const file = CHANGELOG_FILES[lang] ?? CHANGELOG_FILES.en;
	return `https://raw.githubusercontent.com/${REPO}/main/${file}`;
}

export function changelogPageUrl(lang: string): string {
	const file = CHANGELOG_FILES[lang] ?? CHANGELOG_FILES.en;
	return `https://github.com/${REPO}/blob/main/${file}`;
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

// changelog returns the Markdown of the changelog for a language, or undefined when it cannot be fetched.
export function changelog(lang: string): Promise<string | undefined> {
	const url = changelogUrl(lang);
	if (!changelogCache.has(url)) {
		changelogCache.set(
			url,
			(async () => {
				try {
					const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
					if (!r.ok) throw new Error(`HTTP ${r.status}`);
					return await r.text();
				} catch (e) {
					console.warn(`[release] could not read ${url}: ${(e as Error).message}`);
					return undefined;
				}
			})(),
		);
	}
	return changelogCache.get(url)!;
}
