import sharp from 'sharp';
import fs from 'node:fs';

const svg = fs.readFileSync(new URL('../logo.svg', import.meta.url), 'utf8').replace('width="8.5in" height="11in"', 'width="850" height="1100"');
const { data, info } = await sharp(Buffer.from(svg)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
for (let y = 0; y < info.height; y++)
	for (let x = 0; x < info.width; x++)
		if (data[(y * info.width + x) * 4 + 3] > 0) {
			x0 = Math.min(x0, x); x1 = Math.max(x1, x + 1); y0 = Math.min(y0, y); y1 = Math.max(y1, y + 1);
		}
console.log(x0 * 10, y0 * 10, (x1 - x0) * 10, (y1 - y0) * 10);
