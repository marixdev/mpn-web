import fs from 'node:fs';

const src = fs.readFileSync(new URL('../logo.svg', import.meta.url), 'utf8');
const colors = { fil0: '#2F4196', fil1: '#5569BF', fil2: '#3949AB' };
const paths = [...src.matchAll(/<path class="(fil\d)" d="([^"]+)"/g)]
	.map((m) => `<path fill="${colors[m[1]]}" d="${m[2]}"/>`)
	.join('');
const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="1280 2230 6420 4480">${paths}</svg>\n`;
fs.mkdirSync(new URL('../src/assets/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../src/assets/logo.svg', import.meta.url), out);
fs.writeFileSync(new URL('../public/favicon.svg', import.meta.url), out);
console.log('ok', out.length);
