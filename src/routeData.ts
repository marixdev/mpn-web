// Search and social tags Starlight does not write by itself, added to the head of every page: a preview image per
// language, Open Graph values in the form Facebook expects, a descriptive title for the home pages (Starlight would print
// "Mini Panel | Mini Panel") and structured data (JSON-LD) that tells search engines what the site is.
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

const SITE = 'https://mpanel.biz';
const REPO = 'https://github.com/marixdev/mini-panel';

const byLang: Record<string, { og: string; locale: string; homeTitle: string; docs: string }> = {
	en: { og: 'en', locale: 'en_US', homeTitle: 'Mini Panel – Lightweight VPS control panel written in Go', docs: 'Documentation' },
	vi: { og: 'vi', locale: 'vi_VN', homeTitle: 'Mini Panel – Bảng điều khiển VPS gọn nhẹ viết bằng Go', docs: 'Tài liệu' },
	'zh-CN': { og: 'zh', locale: 'zh_CN', homeTitle: 'Mini Panel – 用 Go 编写的轻量级 VPS 控制面板', docs: '文档' },
 ja: { og: 'en', locale: 'ja_JP', homeTitle: 'Mini Panel – Go 製の軽量 VPS コントロールパネル', docs: 'ドキュメント' },
 ko: { og: 'en', locale: 'ko_KR', homeTitle: 'Mini Panel – Go로 만든 경량 VPS 관리 패널', docs: '문서' },
};

type Head = { tag: string; attrs?: Record<string, string | boolean | undefined>; content?: string }[];

// set replaces a tag the head already has (matched by its key attribute) or adds it.
function set(head: Head, tag: string, key: string, value: string, attrs: Record<string, string>) {
	const i = head.findIndex((h) => h.tag === tag && h.attrs?.[key] === value);
	const entry = { tag, attrs: { [key]: value, ...attrs } };
	if (i >= 0) head[i] = entry;
	else head.push(entry);
}

export const onRequest = defineRouteMiddleware((context) => {
	const route = context.locals.starlightRoute;
	const t = byLang[route.lang] ?? byLang.en;
	const head = route.head as Head;
	const path = context.url.pathname;
	const isHome = path === '/' || path === '/vi/' || path === '/zh/' || path === '/ja/' || path === '/ko/';
	const url = SITE + path;
	const description = route.entry.data.description ?? '';
	const image = `${SITE}/og/${t.og}.png`;

	if (isHome) {
		const title = head.find((h) => h.tag === 'title');
		if (title) title.content = t.homeTitle;
		set(head, 'meta', 'property', 'og:title', { content: t.homeTitle });
	}
	set(head, 'meta', 'property', 'og:type', { content: isHome ? 'website' : 'article' });
	set(head, 'meta', 'property', 'og:locale', { content: t.locale });
	for (const other of Object.values(byLang)) {
		if (other !== t) head.push({ tag: 'meta', attrs: { property: 'og:locale:alternate', content: other.locale } });
	}
	set(head, 'meta', 'property', 'og:image', { content: image });
	set(head, 'meta', 'property', 'og:image:width', { content: '1200' });
	set(head, 'meta', 'property', 'og:image:height', { content: '630' });
	set(head, 'meta', 'property', 'og:image:alt', { content: t.homeTitle });
	set(head, 'meta', 'name', 'twitter:image', { content: image });

	const home = route.lang === 'en' ? '/' : route.lang === 'zh-CN' ? '/zh/' : `/${route.lang}/`;
	const graph: Record<string, unknown>[] = [];
	if (isHome) {
		graph.push(
			{ '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE + home, name: 'Mini Panel', description, inLanguage: route.lang },
			{
				'@type': 'SoftwareApplication',
				name: 'Mini Panel',
				url: SITE + home,
				description,
				applicationCategory: 'DeveloperApplication',
				applicationSubCategory: 'Server control panel',
				operatingSystem: 'Linux (Debian, Ubuntu, AlmaLinux, Rocky Linux, CentOS Stream)',
				image,
				license: `${REPO}/blob/main/LICENSE`,
				codeRepository: REPO,
				sameAs: [REPO],
				offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
			},
		);
	} else {
		// Home > the sidebar group holding this page, linked to its first page > this page.
		const items = [{ name: 'Mini Panel', url: SITE + home }];
		for (const g of route.sidebar) {
			if (g.type !== 'group') continue;
			const links = g.entries.filter((e) => e.type === 'link');
			if (links.some((l) => l.isCurrent) && links[0] && !links[0].isCurrent) items.push({ name: g.label, url: SITE + links[0].href });
		}
		items.push({ name: route.entry.data.title, url });
		graph.push(
			{ '@type': 'TechArticle', headline: route.entry.data.title, description, url, inLanguage: route.lang, image, isPartOf: { '@id': `${SITE}/#website` } },
			{ '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })) },
		);
	}
	head.push({ tag: 'script', attrs: { type: 'application/ld+json' }, content: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) });
});
