// scripts/make_story_placeholders.js
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const WIDTH = 1600;
const HEIGHT = 420;

function createCRC32Table() {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      if (c & 1) c = 0xedb88320 ^ (c >>> 1);
      else c = c >>> 1;
    }
    table[n] = c;
  }
  return table;
}

const crcTable = createCRC32Table();
function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = crcTable[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = data.length;
  const buf = Buffer.alloc(12 + len);
  buf.writeUInt32BE(len, 0);
  buf.write(type, 4, 4, 'ascii');
  data.copy(buf, 8);
  const crcBuf = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  buf.writeUInt32BE(crc32(crcBuf), 8 + len);
  return buf;
}

function generateBannerPNG(filename, r1, g1, b1, r2, g2, b2) {
  // Signature
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  // IHDR
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(WIDTH, 0);
  ihdrData.writeUInt32BE(HEIGHT, 4);
  ihdrData.writeUInt8(8, 8); // bit depth
  ihdrData.writeUInt8(6, 9); // RGBA
  ihdrData.writeUInt8(0, 10); // compression
  ihdrData.writeUInt8(0, 11); // filter
  ihdrData.writeUInt8(0, 12); // interlace
  const ihdrChunk = makeChunk('IHDR', ihdrData);

  // Raw image data: (1 filter byte + WIDTH * 4 bytes) per row
  const rowSize = 1 + WIDTH * 4;
  const rawData = Buffer.alloc(rowSize * HEIGHT);

  for (let y = 0; y < HEIGHT; y++) {
    const rowOffset = y * rowSize;
    rawData[rowOffset] = 0; // Filter: None
    const ratioY = y / HEIGHT;

    for (let x = 0; x < WIDTH; x++) {
      const ratioX = x / WIDTH;
      const t = (ratioX * 0.7 + ratioY * 0.3);

      const r = Math.round(r1 * (1 - t) + r2 * t);
      const g = Math.round(g1 * (1 - t) + g2 * t);
      const b = Math.round(b1 * (1 - t) + b2 * t);

      // Subtle vignette and border frame
      const isBorder = (x < 6 || x > WIDTH - 7 || y < 6 || y > HEIGHT - 7);
      const px = rowOffset + 1 + x * 4;
      if (isBorder) {
        rawData[px] = 255;
        rawData[px + 1] = 213;
        rawData[px + 2] = 79;
        rawData[px + 3] = 255;
      } else {
        rawData[px] = r;
        rawData[px + 1] = g;
        rawData[px + 2] = b;
        rawData[px + 3] = 255;
      }
    }
  }

  const deflated = zlib.deflateSync(rawData, { level: 6 });
  const idatChunk = makeChunk('IDAT', deflated);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  const finalPng = Buffer.concat([sig, ihdrChunk, idatChunk, iendChunk]);
  fs.writeFileSync(filename, finalPng);
  console.log(`Generated: ${filename} (${finalPng.length} bytes, ${WIDTH}x${HEIGHT})`);
}

const outDir = path.resolve('src/assets/story');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// 4 Distinct styled banners matching each story panel
generateBannerPNG(path.join(outDir, '1.png'), 20, 20, 80, 41, 182, 246);  // Deep blue to cyan
generateBannerPNG(path.join(outDir, '2.png'), 26, 35, 126, 255, 193, 7);  // Royal blue to gold
generateBannerPNG(path.join(outDir, '3.png'), 74, 20, 140, 236, 64, 122); // Deep purple to magenta
generateBannerPNG(path.join(outDir, '4.png'), 27, 94, 32, 255, 213, 79);  // Forest green to gold celebration
