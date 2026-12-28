import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    crcTable[n] = c >>> 0;
}

const crc32 = (buffer) => {
    let c = 0xffffffff;
    for (let i = 0; i < buffer.length; i += 1) {
        c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
};

const makeChunk = (type, data) => {
    const typeBuf = Buffer.from(type, 'ascii');
    const lenBuf = Buffer.alloc(4);
    lenBuf.writeUInt32BE(data.length, 0);
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
};

const BG = [0x11, 0x11, 0x14, 0xff];
const WHITE = [0xff, 0xff, 0xff, 0xff];
const INDIGO = [0x6e, 0x6e, 0xe8, 0xff];
const CLEAR = [0, 0, 0, 0];

const DOTS = [
    { x: 39.2, y: 32.0, r: 1.95, color: WHITE },
    { x: 43.8, y: 27.0, r: 1.95, color: WHITE },
    { x: 43.8, y: 37.0, r: 1.95, color: WHITE },
    { x: 49.4, y: 27.0, r: 1.55, color: INDIGO },
    { x: 49.4, y: 37.0, r: 1.55, color: INDIGO },
];

const inRoundedRect = (x, y, rx) => {
    const cx = Math.abs(x - 32) - (32 - rx);
    const cy = Math.abs(y - 32) - (32 - rx);
    if (cx <= 0 || cy <= 0) {
        return true;
    }
    return cx * cx + cy * cy <= rx * rx;
};

const sampleColor = (x, y, rounded) => {
    if (rounded && !inRoundedRect(x, y, 18)) {
        return CLEAR;
    }

    const dx = x - 30.5;
    const dy = y - 32.0;
    const distSq = dx * dx + dy * dy;
    if (distSq <= 17.5 * 17.5 && distSq >= 9.5 * 9.5) {
        const inCutout = dx > 0 && Math.abs(dy) < dx;
        if (!inCutout) {
            return WHITE;
        }
    }

    for (const dot of DOTS) {
        const ddx = x - dot.x;
        const ddy = y - dot.y;
        if (ddx * ddx + ddy * ddy <= dot.r * dot.r) {
            return dot.color;
        }
    }

    return BG;
};

const renderChecklyPng = (size, rounded) => {
    const rgba = Buffer.alloc(size * size * 4);
    const ss = 4;
    const inv = 1 / (ss * ss);

    for (let py = 0; py < size; py += 1) {
        for (let px = 0; px < size; px += 1) {
            let r = 0;
            let g = 0;
            let b = 0;
            let a = 0;

            for (let sy = 0; sy < ss; sy += 1) {
                for (let sx = 0; sx < ss; sx += 1) {
                    const u = ((px + (sx + 0.5) / ss) / size) * 64;
                    const v = ((py + (sy + 0.5) / ss) / size) * 64;
                    const c = sampleColor(u, v, rounded);
                    const alpha = c[3] / 255;
                    r += c[0] * alpha;
                    g += c[1] * alpha;
                    b += c[2] * alpha;
                    a += c[3];
                }
            }

            const outAlpha = a * inv;
            const idx = (py * size + px) * 4;
            if (outAlpha > 0.5) {
                const factor = 255 / outAlpha;
                rgba[idx] = Math.min(255, Math.round(r * inv * factor));
                rgba[idx + 1] = Math.min(255, Math.round(g * inv * factor));
                rgba[idx + 2] = Math.min(255, Math.round(b * inv * factor));
                rgba[idx + 3] = Math.min(255, Math.round(outAlpha));
            }
        }
    }

    const stride = size * 4;
    const raw = Buffer.alloc((stride + 1) * size);
    for (let y = 0; y < size; y += 1) {
        raw[y * (stride + 1)] = 0;
        rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
    }

    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(size, 0);
    ihdr.writeUInt32BE(size, 4);
    ihdr[8] = 8;
    ihdr[9] = 6;
    ihdr[10] = 0;
    ihdr[11] = 0;
    ihdr[12] = 0;

    const idat = zlib.deflateSync(raw, { level: 9 });
    return Buffer.concat([
        Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
        makeChunk('IHDR', ihdr),
        makeChunk('IDAT', idat),
        makeChunk('IEND', Buffer.alloc(0)),
    ]);
};

const targets = [
    { file: 'assets/icon.png', size: 512, rounded: false },
    { file: 'assets/favicon.png', size: 64, rounded: true },
    { file: 'public/apple-touch-icon.png', size: 180, rounded: false },
    { file: 'public/icon-192.png', size: 192, rounded: false },
    { file: 'public/icon-512.png', size: 512, rounded: false },
];

for (const target of targets) {
    const outPath = path.resolve(process.cwd(), target.file);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, renderChecklyPng(target.size, target.rounded));
}

console.log('Generated Checkly PNG icons successfully.');
