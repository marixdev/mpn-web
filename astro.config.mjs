// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://mpanel.biz',
	integrations: [
		starlight({
			title: 'Mini Panel',
			logo: { src: './src/assets/logo.svg', alt: 'Mini Panel' },
			customCss: ['./src/styles/landing.css'],
			defaultLocale: 'root',
			locales: {
				root: { label: 'Tiếng Việt', lang: 'vi' },
				en: { label: 'English', lang: 'en' },
			},
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/marixdev/mini-panel' }],
			sidebar: [
				{ label: 'Bắt đầu', translations: { en: 'Getting started' }, items: [
					{ label: 'Giới thiệu', translations: { en: 'Introduction' }, slug: 'intro' },
					{ label: 'Cài đặt', translations: { en: 'Installation' }, slug: 'install' },
					{ label: 'Thiết lập lần đầu', translations: { en: 'First-run setup' }, slug: 'setup' },
					{ label: 'Đăng nhập', translations: { en: 'Signing in' }, slug: 'login' },
				] },
				{ label: 'Website', translations: { en: 'Websites' }, items: [
					{ label: 'Tổng quan Website', translations: { en: 'Websites overview' }, slug: 'websites' },
					{ label: 'Thêm website', translations: { en: 'Adding a website' }, slug: 'websites/add' },
					{ label: 'Tab Tổng quan', translations: { en: 'Overview tab' }, slug: 'websites/overview-tab' },
					{ label: 'SSH / SFTP', translations: { en: 'SSH / SFTP' }, slug: 'websites/ssh' },
					{ label: 'Cơ sở dữ liệu', translations: { en: 'Databases' }, slug: 'websites/databases' },
					{ label: 'Sao lưu', translations: { en: 'Backups' }, slug: 'websites/backups' },
					{ label: 'SSL', translations: { en: 'SSL' }, slug: 'websites/ssl' },
					{ label: 'vHost tùy chỉnh', translations: { en: 'Custom vHost' }, slug: 'websites/vhost' },
					{ label: 'Cron', translations: { en: 'Cron' }, slug: 'websites/cron' },
					{ label: 'Nhật ký', translations: { en: 'Logs' }, slug: 'websites/logs' },
					{ label: 'Terminal', translations: { en: 'Terminal' }, slug: 'websites/terminal' },
					{ label: 'WordPress', translations: { en: 'WordPress' }, slug: 'websites/wordpress' },
				] },
				{ label: 'Email', translations: { en: 'Email' }, items: [
					{ label: 'Máy chủ Email', translations: { en: 'Mail server' }, slug: 'email' },
					{ label: 'Webmail', translations: { en: 'Webmail' }, slug: 'email/webmail' },
					{ label: 'DNS qua Cloudflare', translations: { en: 'DNS via Cloudflare' }, slug: 'email/cloudflare' },
				] },
				{ label: 'Giám sát', translations: { en: 'Monitoring' }, items: [
					{ label: 'Giám sát máy chủ', translations: { en: 'Server monitoring' }, slug: 'monitor' },
				] },
				{ label: 'Tường lửa', translations: { en: 'Firewall' }, items: [
					{ label: 'Tường lửa', translations: { en: 'Firewall' }, slug: 'firewall' },
				] },
				{ label: 'Dịch vụ', translations: { en: 'Services' }, items: [
					{ label: 'Quản lý dịch vụ', translations: { en: 'Managing services' }, slug: 'services' },
				] },
				{ label: 'Bảo mật', translations: { en: 'Security' }, items: [
					{ label: 'WAF & fail2ban', translations: { en: 'WAF & fail2ban' }, slug: 'security' },
				] },
				{ label: 'Cài đặt tài khoản', translations: { en: 'Account settings' }, items: [
					{ label: 'Mật khẩu & 2FA', translations: { en: 'Password & 2FA' }, slug: 'account-settings' },
				] },
			],
		}),
	],
});
