// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// On a visitor's first page, pick the language by country: Vietnam gets Vietnamese, China gets Chinese, everyone else
// English. The country comes from api.country.is (the visitor's IP is sent there once). If that fails or is slow, the
// browser's time zone decides instead. The choice goes into the "lang" cookie, which the language menu also sets, so
// it happens only once and a language picked by hand always wins. Search engine crawlers are never redirected.
const geoLanguage = `(() => {
  try {
    if (/(^|; )lang=/.test(document.cookie) || /bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent)) return;
    const keep = (lang) => { document.cookie = 'lang=' + lang + '; path=/; max-age=31536000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : ''); };
    const go = (lang) => {
      keep(lang);
      const rest = location.pathname.replace(/^\\/(en|zh)(\\/|$)/, '/');
      const want = lang === 'vi' ? rest : '/' + lang + rest;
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

// https://astro.build/config
export default defineConfig({
	site: 'https://mpanel.biz',
	integrations: [
		starlight({
			title: 'Mini Panel',
			logo: { src: './src/assets/logo.svg', alt: 'Mini Panel' },
			customCss: ['./src/styles/landing.css'],
			components: { Footer: './src/components/Footer.astro' },
			head: [{ tag: 'script', content: geoLanguage }],
			defaultLocale: 'root',
			locales: {
				root: { label: 'Tiếng Việt', lang: 'vi' },
				en: { label: 'English', lang: 'en' },
				zh: { label: '简体中文', lang: 'zh-CN' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/marixdev/mini-panel' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/QCzpvyYpKc' },
			],
			sidebar: [
				{ label: 'Bắt đầu', translations: { en: 'Getting started', 'zh-CN': '入门' }, items: [
					{ label: 'Giới thiệu', translations: { en: 'Introduction', 'zh-CN': '简介' }, slug: 'intro' },
					{ label: 'Cài đặt', translations: { en: 'Installation', 'zh-CN': '安装' }, slug: 'install' },
					{ label: 'Thiết lập lần đầu', translations: { en: 'First-run setup', 'zh-CN': '首次设置' }, slug: 'setup' },
					{ label: 'Đăng nhập', translations: { en: 'Signing in', 'zh-CN': '登录' }, slug: 'login' },
				] },
				{ label: 'Website', translations: { en: 'Websites', 'zh-CN': '网站' }, items: [
					{ label: 'Tổng quan Website', translations: { en: 'Websites overview', 'zh-CN': '网站概览' }, slug: 'websites' },
					{ label: 'Thêm website', translations: { en: 'Adding a website', 'zh-CN': '添加网站' }, slug: 'websites/add' },
					{ label: 'Tab Tổng quan', translations: { en: 'Overview tab', 'zh-CN': '概览标签页' }, slug: 'websites/overview-tab' },
					{ label: 'Tệp', translations: { en: 'Files', 'zh-CN': '文件' }, slug: 'websites/files' },
					{ label: 'SSH / SFTP', translations: { en: 'SSH / SFTP', 'zh-CN': 'SSH / SFTP' }, slug: 'websites/ssh' },
					{ label: 'Cơ sở dữ liệu', translations: { en: 'Databases', 'zh-CN': '数据库' }, slug: 'websites/databases' },
					{ label: 'Sao lưu', translations: { en: 'Backups', 'zh-CN': '备份' }, slug: 'websites/backups' },
					{ label: 'SSL', translations: { en: 'SSL', 'zh-CN': 'SSL' }, slug: 'websites/ssl' },
					{ label: 'vHost tùy chỉnh', translations: { en: 'Custom vHost', 'zh-CN': '自定义 vHost' }, slug: 'websites/vhost' },
					{ label: 'Cron', translations: { en: 'Cron', 'zh-CN': '计划任务' }, slug: 'websites/cron' },
					{ label: 'Nhật ký', translations: { en: 'Logs', 'zh-CN': '日志' }, slug: 'websites/logs' },
					{ label: 'Terminal', translations: { en: 'Terminal', 'zh-CN': '终端' }, slug: 'websites/terminal' },
					{ label: 'WordPress', translations: { en: 'WordPress', 'zh-CN': 'WordPress' }, slug: 'websites/wordpress' },
				] },
				{ label: 'Email', translations: { en: 'Email', 'zh-CN': '邮件' }, items: [
					{ label: 'Máy chủ Email', translations: { en: 'Mail server', 'zh-CN': '邮件服务器' }, slug: 'email' },
					{ label: 'Webmail', translations: { en: 'Webmail', 'zh-CN': 'Webmail' }, slug: 'email/webmail' },
					{ label: 'DNS qua Cloudflare', translations: { en: 'DNS via Cloudflare', 'zh-CN': '通过 Cloudflare 配置 DNS' }, slug: 'email/cloudflare' },
				] },
				{ label: 'Giám sát', translations: { en: 'Monitoring', 'zh-CN': '监控' }, items: [
					{ label: 'Giám sát máy chủ', translations: { en: 'Server monitoring', 'zh-CN': '服务器监控' }, slug: 'monitor' },
				] },
				{ label: 'Tường lửa', translations: { en: 'Firewall', 'zh-CN': '防火墙' }, items: [
					{ label: 'Tường lửa', translations: { en: 'Firewall', 'zh-CN': '防火墙' }, slug: 'firewall' },
				] },
				{ label: 'Dịch vụ', translations: { en: 'Services', 'zh-CN': '服务' }, items: [
					{ label: 'Quản lý dịch vụ', translations: { en: 'Managing services', 'zh-CN': '管理服务' }, slug: 'services' },
				] },
				{ label: 'Bảo mật', translations: { en: 'Security', 'zh-CN': '安全' }, items: [
					{ label: 'WAF & fail2ban', translations: { en: 'WAF & fail2ban', 'zh-CN': 'WAF 与 fail2ban' }, slug: 'security' },
				] },
				{ label: 'Cài đặt tài khoản', translations: { en: 'Account settings', 'zh-CN': '账户设置' }, items: [
					{ label: 'Mật khẩu & 2FA', translations: { en: 'Password & 2FA', 'zh-CN': '密码与 2FA' }, slug: 'account-settings' },
				] },
			],
		}),
	],
});
