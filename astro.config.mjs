// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LOCALES, GROUPS } from './src/lib/locales.ts';

// On a visitor's first page, pick the language by country: Vietnam gets Vietnamese, China gets Chinese, everyone else
// English. The country comes from api.country.is (the visitor's IP is sent there once). If that fails or is slow, the
// browser's time zone decides instead. The choice goes into the "lang" cookie, which the language menu also sets, so
// it happens only once and a language picked by hand always wins. Search engine crawlers are never redirected.
const geoLanguage = `(() => {
  try {
    if (/(^|; )lang=/.test(document.cookie) || /bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent)) return;
    // A page of one of the other languages was asked for by its address: leave it as it is.
    if (/^\\/(ja|ko|de|fr|es|pt-br|id|ru|tr|th|fil)(\\/|$)/.test(location.pathname)) return;
    const keep = (lang) => { document.cookie = 'lang=' + lang + '; path=/; max-age=31536000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : ''); };
    const go = (lang) => {
      keep(lang);
      const rest = location.pathname.replace(/^\\/(vi|zh|ja|ko|de|fr|es|pt-br|id|ru|tr|th|fil)(\\/|$)/, '/');
      const want = lang === 'en' ? rest : '/' + lang + rest;
      if (want !== location.pathname) location.replace(want + location.search + location.hash);
    };
    const byZone = () => {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return /^Asia\\/(Ho_Chi_Minh|Saigon)$/.test(tz) ? 'vi' : /^Asia\\/(Shanghai|Chongqing|Harbin|Urumqi|Kashgar)$/.test(tz) ? 'zh' : 'en';
    };
    const ctl = new AbortController();
    setTimeout(() => ctl.abort(), 2500);
    fetch('https://api.country.is/', { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => go(d.country === 'VN' ? 'vi' : d.country === 'CN' ? 'zh' : 'en'))
      .catch(() => go(byZone()));
  } catch (_) {}
})();`;

// Old English URLs (/en/<page>) moved to the root. Each English page gets a redirect from its /en/ address, generated from
// the files in src/content/docs so new pages need no entry here. The Vietnamese and Chinese folders are skipped.
function legacyEnglishRedirects() {
	const docs = fileURLToPath(new URL('./src/content/docs/', import.meta.url));
	const redirects = { '/en': '/' };
	const walk = (dir, rel) => {
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			if (entry.isDirectory()) {
				if (!rel && LOCALES.some((l) => l.key === entry.name)) continue;
				walk(join(dir, entry.name), rel ? `${rel}/${entry.name}` : entry.name);
			} else if (/\.mdx?$/.test(entry.name)) {
				const name = entry.name.replace(/\.mdx?$/, '');
				const page = name === 'index' ? rel : rel ? `${rel}/${name}` : name;
				redirects[page ? `/en/${page}` : '/en'] = page ? `/${page}/` : '/';
			}
		}
	};
	walk(docs, '');
	return redirects;
}

// lastModified gives the sitemap the date of the last commit that changed the page's source file, so search engines
// re-read only pages that changed. A page without a source file (or outside git) gets no date.
function lastModified(url) {
	const path = new URL(url).pathname.replace(/^\/|\/$/g, '');
	const docs = fileURLToPath(new URL('./src/content/docs/', import.meta.url));
	for (const f of [`${path}.md`, `${path}.mdx`, `${path}/index.md`, `${path}/index.mdx`, path ? '' : 'index.mdx']) {
		if (!f || !existsSync(join(docs, f))) continue;
		try {
			const d = execFileSync('git', ['log', '-1', '--format=%cI', '--', join(docs, f)], { encoding: 'utf8' }).trim();
			return d ? new Date(d) : undefined;
		} catch {
			return undefined;
		}
	}
	return undefined;
}

// The title of a translated page, read from its front matter, so the sidebar of a new language needs no list of labels.
function pageTitle(key, slug) {
	const docs = fileURLToPath(new URL('./src/content/docs/', import.meta.url));
	for (const f of [`${slug}.md`, `${slug}.mdx`, `${slug}/index.md`, `${slug}/index.mdx`]) {
		const file = join(docs, key, f);
		if (!existsSync(file)) continue;
		const m = readFileSync(file, 'utf8').match(/^title:\s*(.+)$/m);
		if (m) return m[1].trim().replace(/^(['"])(.*)\1$/, '$2');
	}
	return undefined;
}

// Adds the labels of the languages that have no hand-written ones (ja, ko, de ...): group names from src/lib/locales.ts,
// page names from the translated pages.
function withTranslatedLabels(groups) {
	const added = LOCALES.filter((l) => !['root', 'vi', 'zh'].includes(l.key));
	for (const g of groups) {
		g.translations = { ...g.translations };
		for (const l of added) if (GROUPS[g.label]?.[l.key]) g.translations[l.lang] = GROUPS[g.label][l.key];
		for (const item of g.items) {
			item.translations = { ...item.translations };
			for (const l of added) {
				const title = pageTitle(l.key, item.slug);
				if (title) item.translations[l.lang] = title;
			}
		}
	}
	return groups;
}

// https://astro.build/config
export default defineConfig({
	site: 'https://mpanel.biz',
	redirects: legacyEnglishRedirects(),
	// Dev-only: lets the v0 preview domains reach the Astro dev server. Has no effect on the production build.
	vite: {
		server: {
			allowedHosts: [
				'mpanel-website-redesign-mini-panel-site-2de47ac8ff0e380c.v0.build',
				'mpanel-website-redesign-2de47ac8ff0e380c.v0.build',
			],
		},
	},
	integrations: [
		// Starlight adds this integration with the same i18n settings when it is missing; it is listed here only to add
		// last-modified dates. The old /en/ redirect pages are left out.
		sitemap({
			i18n: { defaultLocale: 'root', locales: Object.fromEntries(LOCALES.map((l) => [l.key, l.lang])) },
			filter: (page) => !/^https:\/\/mpanel\.biz\/en(\/|$)/.test(page),
			serialize(item) {
				const lastmod = lastModified(item.url);
				return lastmod ? { ...item, lastmod: lastmod.toISOString() } : item;
			},
		}),
		starlight({
			title: 'Mini Panel',
			routeMiddleware: './src/routeData.ts',
			logo: { src: './src/assets/logo.svg', alt: 'Mini Panel' },
			customCss: ['./src/styles/landing.css'],
			components: { Footer: './src/components/Footer.astro', Hero: './src/components/Hero.astro' },
			head: [{ tag: 'script', content: geoLanguage }],
			defaultLocale: 'root',
			locales: Object.fromEntries(LOCALES.map((l) => [l.key, { label: l.label, lang: l.lang }])),
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/marixdev/mini-panel' },
				{ icon: 'telegram', label: 'Telegram', href: 'https://t.me/minipanelbiz' },
			],
			sidebar: withTranslatedLabels([
				{ label: 'Getting started', translations: { vi: 'Bắt đầu', 'zh-CN': '入门' }, items: [
					{ label: 'Introduction', translations: { vi: 'Giới thiệu', 'zh-CN': '简介' }, slug: 'intro' },
					{ label: 'Installation', translations: { vi: 'Cài đặt', 'zh-CN': '安装' }, slug: 'install' },
					{ label: 'First-run setup', translations: { vi: 'Thiết lập lần đầu', 'zh-CN': '首次设置' }, slug: 'setup' },
					{ label: 'Signing in', translations: { vi: 'Đăng nhập', 'zh-CN': '登录' }, slug: 'login' },
					{ label: 'Server overview', translations: { vi: 'Tổng quan máy chủ', 'zh-CN': '服务器概览' }, slug: 'overview' },
					{ label: 'Quick search', translations: { vi: 'Tìm nhanh', 'zh-CN': '快速搜索', 'de': 'Schnellsuche', 'es': 'Búsqueda rápida', 'fil': 'Mabilisang paghahanap', 'fr': 'Recherche rapide', 'id': 'Pencarian cepat', 'ja': 'クイック検索', 'ko': '빠른 검색', 'pt-BR': 'Busca rápida', 'ru': 'Быстрый поиск', 'th': 'ค้นหาด่วน', 'tr': 'Hızlı arama' }, slug: 'quick-search' },
					{ label: 'Changelog', translations: { vi: 'Nhật ký thay đổi', 'zh-CN': '更新日志' }, slug: 'changelog' },
				] },
				{ label: 'Websites', translations: { vi: 'Website', 'zh-CN': '网站' }, items: [
					{ label: 'Websites overview', translations: { vi: 'Tổng quan Website', 'zh-CN': '网站概览' }, slug: 'websites' },
					{ label: 'Adding a website', translations: { vi: 'Thêm website', 'zh-CN': '添加网站' }, slug: 'websites/add' },
					{ label: 'Overview tab', translations: { vi: 'Tab Tổng quan', 'zh-CN': '概览标签页' }, slug: 'websites/overview-tab' },
					{ label: 'Files', translations: { vi: 'Tệp', 'zh-CN': '文件' }, slug: 'websites/files' },
					{ label: 'SSH / SFTP', translations: { vi: 'SSH / SFTP', 'zh-CN': 'SSH / SFTP' }, slug: 'websites/ssh' },
					{ label: 'Databases', translations: { vi: 'Cơ sở dữ liệu', 'zh-CN': '数据库' }, slug: 'websites/databases' },
					{ label: 'Backups', translations: { vi: 'Sao lưu', 'zh-CN': '备份' }, slug: 'websites/backups' },
					{ label: 'SSL', translations: { vi: 'SSL', 'zh-CN': 'SSL' }, slug: 'websites/ssl' },
					{ label: 'Custom vHost', translations: { vi: 'vHost tùy chỉnh', 'zh-CN': '自定义 vHost' }, slug: 'websites/vhost' },
					{ label: 'Cron', translations: { vi: 'Cron', 'zh-CN': '计划任务' }, slug: 'websites/cron' },
					{ label: 'Background services', translations: { vi: 'Dịch vụ nền', 'zh-CN': '后台服务' }, slug: 'websites/background' },
					{ label: 'Logs', translations: { vi: 'Nhật ký', 'zh-CN': '日志' }, slug: 'websites/logs' },
					{ label: 'Terminal', translations: { vi: 'Terminal', 'zh-CN': '终端' }, slug: 'websites/terminal' },
					{ label: 'WordPress', translations: { vi: 'WordPress', 'zh-CN': 'WordPress' }, slug: 'websites/wordpress' },
				] },
				{ label: 'Tools', translations: { vi: 'Công cụ', 'zh-CN': '工具' }, items: [
					{ label: 'Website Speed Test', translations: { vi: 'Kiểm tra tốc độ website', 'zh-CN': '网站速度测试' }, slug: 'tools/website-speed-test' },
					{ label: 'Cloudflare DNS', slug: 'tools/cloudflare-dns' },
					{ label: 'Local DNS', slug: 'tools/local-dns' },
				] },
				{ label: 'Email', translations: { vi: 'Email', 'zh-CN': '邮件' }, items: [
					{ label: 'Mail server', translations: { vi: 'Máy chủ Email', 'zh-CN': '邮件服务器' }, slug: 'email' },
					{ label: 'Webmail', translations: { vi: 'Webmail', 'zh-CN': 'Webmail' }, slug: 'email/webmail' },
					{ label: 'DNS via Cloudflare', translations: { vi: 'DNS qua Cloudflare', 'zh-CN': '通过 Cloudflare 配置 DNS' }, slug: 'email/cloudflare' },
				] },
				{ label: 'Monitoring', translations: { vi: 'Giám sát', 'zh-CN': '监控' }, items: [
					{ label: 'Server monitoring', translations: { vi: 'Giám sát máy chủ', 'zh-CN': '服务器监控' }, slug: 'monitor' },
					{ label: 'Telegram alerts', translations: { vi: 'Cảnh báo Telegram', 'zh-CN': 'Telegram 警报' }, slug: 'notify' },
					{ label: 'Activity log', translations: { vi: 'Nhật ký hoạt động', 'zh-CN': '操作日志' }, slug: 'activity' },
				] },
				{ label: 'Firewall', translations: { vi: 'Tường lửa', 'zh-CN': '防火墙' }, items: [
					{ label: 'Firewall', translations: { vi: 'Tường lửa', 'zh-CN': '防火墙' }, slug: 'firewall' },
				] },
				{ label: 'Services', translations: { vi: 'Dịch vụ', 'zh-CN': '服务' }, items: [
					{ label: 'Managing services', translations: { vi: 'Quản lý dịch vụ', 'zh-CN': '管理服务' }, slug: 'services' },
				] },
				{ label: 'Security', translations: { vi: 'Bảo mật', 'zh-CN': '安全' }, items: [
					{ label: 'WAF, fail2ban & malware scan', translations: { vi: 'WAF, fail2ban & quét mã độc', 'zh-CN': 'WAF、fail2ban 与恶意代码扫描' }, slug: 'security' },
				] },
				{ label: 'Account settings', translations: { vi: 'Cài đặt tài khoản', 'zh-CN': '账户设置' }, items: [
					{ label: 'Password & 2FA', translations: { vi: 'Mật khẩu & 2FA', 'zh-CN': '密码与 2FA' }, slug: 'account-settings' },
					{ label: 'Users', translations: { vi: 'Người dùng', 'zh-CN': '用户' }, slug: 'users' },
				] },
			]),
		}),
	],
});
