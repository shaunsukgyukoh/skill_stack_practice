import { mkdir, writeFile } from "node:fs/promises";
import { deflateSync } from "node:zlib";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let value = n;
  for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
  crcTable[n] = value >>> 0;
}
const crc32 = (buffer) => {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const name = Buffer.from(type);
  const body = Buffer.concat([name, data]);
  const header = Buffer.alloc(4);
  header.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([header, body, checksum]);
};
const hex = (value) => value.match(/[a-f\d]{2}/gi).map((pair) => parseInt(pair, 16));

function renderPng(size) {
  const background = hex("17352f");
  const foreground = hex("bff3d7");
  const accent = hex("f2b97c");
  const rows = [];
  const scale = size / 180;
  const sShape = ["01111", "11000", "11000", "01110", "00011", "00011", "11110"];
  const left = Math.round(53 * scale);
  const top = Math.round(35 * scale);
  const cell = Math.round(15 * scale);
  for (let y = 0; y < size; y += 1) {
    const row = Buffer.alloc(1 + size * 4);
    row[0] = 0;
    for (let x = 0; x < size; x += 1) {
      const nx = x / size;
      const ny = y / size;
      const dx = nx - 0.79;
      const dy = ny - 0.245;
      const isAccent = dx * dx + dy * dy < 0.012 * 0.012;
      const shapeX = Math.floor((x - left) / cell);
      const shapeY = Math.floor((y - top) / cell);
      const inS = shapeX >= 0 && shapeX < 5 && shapeY >= 0 && shapeY < sShape.length &&
        sShape[shapeY][shapeX] === "1" && x >= left && y >= top;
      const color = isAccent ? accent : inS ? foreground : background;
      const offset = 1 + x * 4;
      row[offset] = color[0];
      row[offset + 1] = color[1];
      row[offset + 2] = color[2];
      row[offset + 3] = 255;
    }
    rows.push(row);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header[8] = 8;
  header[9] = 6;
  const data = Buffer.concat([signature, chunk("IHDR", header), chunk("IDAT", deflateSync(Buffer.concat(rows))), chunk("IEND", Buffer.alloc(0))]);
  return data;
}

await mkdir(resolve(root, "assets"), { recursive: true });
for (const size of [180, 512]) await writeFile(resolve(root, `assets/icon-${size}.png`), renderPng(size));
process.stdout.write("Generated iPhone and installable app icons.\n");
