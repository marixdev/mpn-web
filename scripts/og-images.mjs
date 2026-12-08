// Draws the social preview images (1200x630) in public/og/, one per language: the logo, the name, the tagline and a
// screenshot of the panel. Run `node scripts/og-images.mjs` after changing the tagline or the screenshots; the PNGs are
// committed so a normal build does not need fonts or this script.
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';

const W = 1200, H = 630;
const logo = readFileSync('src/assets/logo.svg', 'utf8').replace(/^<svg /, '<svg width="96" height="67" ');
const font = "'Segoe UI', Arial, 'Microsoft YaHei', 'Yu Gothic', 'Malgun Gothic', 'Leelawadee UI', sans-serif";
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const langs = {
	en: { lines: ['Lightweight control panel', 'for your VPS'], sub: 'Websites, databases, email and SSL. One file, written in Go.' },
	vi: { lines: ['Bảng điều khiển VPS', 'gọn nhẹ, một tệp'], sub: 'Website, cơ sở dữ liệu, email và SSL. Viết bằng Go.' },
	zh: { lines: ['轻量级 VPS 控制面板', '单个文件即可运行'], sub: '网站、数据库、邮件和 SSL，用 Go 编写。' },
	ja: { lines: ['軽量な VPS コントロールパネル', '1 つのファイルで動作'], sub: 'ウェブサイト、データベース、メール、SSL。Go 製。' },
	ko: { lines: ['가벼운 VPS 컨트롤 패널', '파일 하나로 실행'], sub: '웹사이트, 데이터베이스, 이메일, SSL. Go로 작성.' },
	de: { lines: ['Schlankes Control-Panel', 'für Ihren VPS'], sub: 'Websites, Datenbanken, E-Mail und SSL. Eine Datei, in Go.' },
	fr: { lines: ['Panneau de contrôle léger', 'pour votre VPS'], sub: 'Sites, bases de données, e-mail et SSL. Un fichier, en Go.' },
	es: { lines: ['Panel de control ligero', 'para su VPS'], sub: 'Sitios, bases de datos, correo y SSL. Un archivo, en Go.' },
	'pt-BR': { lines: ['Painel de controle leve', 'para o seu VPS'], sub: 'Sites, bancos de dados, e-mail e SSL. Um arquivo, em Go.' },
	id: { lines: ['Panel kontrol ringan', 'untuk VPS Anda'], sub: 'Situs web, basis data, email, dan SSL. Satu berkas, ditulis dengan Go.' },
	ru: { lines: ['Лёгкая панель управления', 'для вашего VPS'], sub: 'Сайты, базы данных, почта и SSL. Один файл, на Go.' },
	tr: { lines: ['VPS’iniz için hafif', 'kontrol paneli'], sub: 'Web siteleri, veritabanları, e-posta ve SSL. Tek dosya, Go ile.' },
	th: { lines: ['แผงควบคุม VPS น้ำหนักเบา', 'ไฟล์เดียวก็ใช้งานได้'], sub: 'เว็บไซต์ ฐานข้อมูล อีเมล และ SSL เขียนด้วย Go' },
	fil: { lines: ['Magaang control panel', 'para sa iyong VPS'], sub: 'Mga website, database, email at SSL. Isang file, sa Go.' },
};

mkdirSync('public/og', { recursive: true });
for (const [lang, t] of Object.entries(langs)) {
	// The screenshot sits on the right, cut off by the edge like a window peeking in.
	const shot = await sharp(`src/assets/screenshots/${lang}/monitor.png`).resize({ width: 640, height: 420, fit: 'cover', position: 'top' }).png().toBuffer();
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f1430"/><stop offset="1" stop-color="#1f2a6b"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<rect x="640" y="150" width="600" height="440" rx="18" fill="#000" opacity="0.35"/>
<g transform="translate(72,72)">${logo}</g>
<text x="184" y="125" font-family="${font}" font-size="40" font-weight="700" fill="#fff">Mini Panel</text>
${t.lines.map((l, i) => `<text x="72" y="${265 + i * 66}" font-family="${font}" font-size="54" font-weight="700" fill="${i ? '#a9b6ff' : '#fff'}">${esc(l)}</text>`).join('\n')}
<text x="72" y="${265 + t.lines.length * 66 + 20}" font-family="${font}" font-size="24" fill="#c9d0f0">${esc(t.sub)}</text>
<text x="72" y="566" font-family="${font}" font-size="26" font-weight="600" fill="#8c9cff">mpanel.biz</text>
</svg>`;
	await sharp(Buffer.from(svg))
		.composite([{ input: await sharp({ create: { width: 644, height: 424, channels: 4, background: '#3a4790' } }).png().toBuffer(), left: 628, top: 158 },
			{ input: shot, left: 630, top: 160 }])
		.png({ compressionLevel: 9, palette: true, quality: 90 })
		.toFile(`public/og/${lang}.png`);
	console.log(`public/og/${lang}.png`);
}
