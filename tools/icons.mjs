// Minimalist Muji-style icon for text-diff: paper frame with red/green highlight bars.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n;
      const v = (y + 0.5) / n;
      let color = 0x345747; // Muji deep forest green backdrop

      // Rounded-feel inner paper sheet
      const inSheet = u >= 0.20 && u <= 0.80 && v >= 0.16 && v <= 0.84;
      if (inSheet) {
        color = 0xf6f4ee;
        // Neutral top text bar
        if (u >= 0.30 && u <= 0.62 && v >= 0.28 && v <= 0.34) color = 0x6f6a60;
        // Red deleted highlight bar
        if (u >= 0.30 && u <= 0.70 && v >= 0.45 && v <= 0.54) color = 0xc95a58;
        // Green added highlight bar
        if (u >= 0.30 && u <= 0.70 && v >= 0.62 && v <= 0.71) color = 0x3b8459;
      }

      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
