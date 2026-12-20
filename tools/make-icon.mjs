// Generates the plugin listing icon (512x512 PNG, woven threads) with no dependencies.
import fs from 'node:fs';
import zlib from 'node:zlib';
const N = 512, bg = [18, 32, 56], warp = [64, 196, 170], weft = [244, 190, 80];
const px = Buffer.alloc(N * (N * 4 + 1));
const pitch = 64, w = 22;
for (let y = 0; y < N; y++) {
  px[y * (N * 4 + 1)] = 0;
  for (let x = 0; x < N; x++) {
    const cx = Math.floor(x / pitch), cy = Math.floor(y / pitch);
    const inV = (x % pitch) > (pitch - w) / 2 && (x % pitch) < (pitch + w) / 2;
    const inH = (y % pitch) > (pitch - w) / 2 && (y % pitch) < (pitch + w) / 2;
    let c = bg;
    if (inV && inH) c = (cx + cy) % 2 ? warp : weft;     // crossing: alternate over/under
    else if (inV) c = warp; else if (inH) c = weft;
    const edge = x < 24 || y < 24 || x >= N - 24 || y >= N - 24;
    if (edge) c = bg;
    const o = y * (N * 4 + 1) + 1 + x * 4; px[o] = c[0]; px[o + 1] = c[1]; px[o + 2] = c[2]; px[o + 3] = 255;
  }
}
const crc = (b) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } let r = 0xffffffff; for (const v of b) r = t[(r ^ v) & 255] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const cr = Buffer.alloc(4); cr.writeUInt32BE(crc(td)); return Buffer.concat([len, td, cr]); };
const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(N, 0); ihdr.writeUInt32BE(N, 4); ihdr[8] = 8; ihdr[9] = 6;
fs.writeFileSync(process.argv[2] || 'icon.png', Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(px)), chunk('IEND', Buffer.alloc(0))]));
