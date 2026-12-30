// Small QR code maker (byte mode, error correction M, versions 1-10), so no outside service is needed.
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
for (let i = 0, v = 1; i < 255; i++) {
  EXP[i] = EXP[i + 255] = v;
  LOG[v] = i;
  v = (v << 1) ^ (v & 0x80 ? 0x11d : 0);
}
const gfMul = (a: number, b: number) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

const rsGenPoly = (deg: number) => {
  let p = [1];
  for (let i = 0; i < deg; i++) {
    const next: number[] = new Array(p.length + 1).fill(0);
    const r = EXP[i];
    for (let j = 0; j < p.length; j++) {
      next[j] ^= p[j];
      next[j + 1] ^= gfMul(p[j], r);
    }
    p = next;
  }
  return p;
};

const rsEncode = (data: Uint8Array, ecLen: number) => {
  const gen = rsGenPoly(ecLen);
  const buf = new Uint8Array(data.length + ecLen);
  buf.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = buf[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) buf[i + j] ^= gfMul(gen[j], coef);
    }
  }
  return buf.slice(data.length);
};

// [version, totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignCoords]
type Spec = [number, number, number, number, number, number, number, number[]];
const SPECS: Spec[] = [
  [1,  26,  10, 1, 16, 0,  0, []],
  [2,  44,  16, 1, 28, 0,  0, [6, 18]],
  [3,  70,  26, 1, 44, 0,  0, [6, 22]],
  [4,  100, 18, 2, 32, 0,  0, [6, 26]],
  [5,  134, 24, 2, 43, 0,  0, [6, 30]],
  [6,  172, 16, 4, 27, 0,  0, [6, 34]],
  [7,  196, 18, 4, 31, 0,  0, [6, 22, 38]],
  [8,  242, 22, 2, 38, 2, 39, [6, 24, 42]],
  [9,  292, 22, 3, 36, 2, 37, [6, 26, 46]],
  [10, 346, 26, 4, 43, 1, 44, [6, 28, 50]],
];

const bchFormat = (mask: number) => {
  const data = mask; // ECC M = 00 -> (00 << 3) | mask
  let d = data << 10;
  for (let i = 4; i >= 0; i--) {
    if (d & (1 << (i + 10))) d ^= 0x537 << i;
  }
  return ((data << 10) | d) ^ 0x5412;
};

const bchVersion = (ver: number) => {
  let d = ver << 12;
  for (let i = 5; i >= 0; i--) {
    if (d & (1 << (i + 12))) d ^= 0x1f25 << i;
  }
  return (ver << 12) | d;
};

// Rows of 1 (dark) and 0 (light).
export const encodeQr = (text: string): number[][] => {
  const bytes = new TextEncoder().encode(text);
  let spec: Spec | null = null;
  for (const s of SPECS) {
    const capBits = (s[3] * s[4] + s[5] * s[6]) * 8;
    const hdrBits = 4 + (s[0] < 10 ? 8 : 16);
    if (hdrBits + bytes.length * 8 <= capBits) { spec = s; break; }
  }
  if (!spec) throw new Error("URL too long for QR");

  const [ver, , ecLen, g1B, g1D, g2B, g2D, align] = spec;
  const totalData = g1B * g1D + g2B * g2D;
  const bits: number[] = [];
  const pushBits = (val: number, n: number) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  pushBits(0b0100, 4);
  pushBits(bytes.length, ver < 10 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);
  for (let i = 0; i < 4 && bits.length < totalData * 8; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const padBytes = [0xec, 0x11];
  for (let p = 0; bits.length < totalData * 8; p++) pushBits(padBytes[p & 1], 8);

  const dataBytes = new Uint8Array(totalData);
  for (let i = 0; i < totalData; i++) {
    let v = 0;
    for (let b = 0; b < 8; b++) v = (v << 1) | bits[i * 8 + b];
    dataBytes[i] = v;
  }

  const blocks: Uint8Array[] = [];
  const ecs: Uint8Array[] = [];
  let off = 0;
  for (let i = 0; i < g1B; i++) {
    const sl = dataBytes.slice(off, off + g1D); off += g1D;
    blocks.push(sl); ecs.push(rsEncode(sl, ecLen));
  }
  for (let i = 0; i < g2B; i++) {
    const sl = dataBytes.slice(off, off + g2D); off += g2D;
    blocks.push(sl); ecs.push(rsEncode(sl, ecLen));
  }

  const codewords: number[] = [];
  const maxD = Math.max(g1D, g2D);
  for (let i = 0; i < maxD; i++) {
    for (const bl of blocks) if (i < bl.length) codewords.push(bl[i]);
  }
  for (let i = 0; i < ecLen; i++) {
    for (const ec of ecs) codewords.push(ec[i]);
  }

  const size = ver * 4 + 17;
  const grid = Array.from({ length: size }, () => new Array<number>(size).fill(-1));
  const fixed = Array.from({ length: size }, () => new Uint8Array(size));
  const set = (r: number, c: number, val: number) => { grid[r][c] = val; fixed[r][c] = 1; };

  const drawFinder = (r0: number, c0: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr, c = c0 + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const on = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        set(r, c, on ? 1 : 0);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    set(6, i, i % 2 === 0 ? 1 : 0);
    set(i, 6, i % 2 === 0 ? 1 : 0);
  }

  for (const r0 of align) {
    for (const c0 of align) {
      // Only the three corner squares are skipped; the ones on the timing lines are drawn.
      const last = size - 7;
      if ((r0 === 6 && (c0 === 6 || c0 === last)) || (r0 === last && c0 === 6)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const on = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
          set(r0 + dr, c0 + dc, on ? 1 : 0);
        }
      }
    }
  }

  set(4 * ver + 9, 8, 1); // dark module
  // reserve format info
  for (let i = 0; i < 9; i++) {
    if (i !== 6) { fixed[8][i] = 1; fixed[i][8] = 1; }
  }
  for (let i = 0; i < 8; i++) {
    fixed[8][size - 1 - i] = 1;
    if (i < 7) fixed[size - 1 - i][8] = 1;
  }
  if (ver >= 7) {
    const vb = bchVersion(ver);
    for (let i = 0; i < 18; i++) {
      const bit = (vb >> i) & 1;
      set(Math.floor(i / 3), size - 11 + (i % 3), bit);
      set(size - 11 + (i % 3), Math.floor(i / 3), bit);
    }
  }

  const bitStream: number[] = [];
  for (const cw of codewords) for (let b = 7; b >= 0; b--) bitStream.push((cw >> b) & 1);

  let bi = 0, up = true;
  for (let c = size - 1; c > 0; c -= 2) {
    if (c === 6) c--;
    for (let step = 0; step < size; step++) {
      const r = up ? size - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const cc = c - dx;
        if (!fixed[r][cc]) {
          grid[r][cc] = bi < bitStream.length ? bitStream[bi++] : 0;
        }
      }
    }
    up = !up;
  }

  const maskFns: ((r: number, c: number) => boolean)[] = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];

  let bestGrid = grid, bestPenalty = Infinity;
  for (let m = 0; m < 8; m++) {
    const cand = grid.map((row, r) => row.map((v, c) => (fixed[r][c] ? v : v ^ (maskFns[m](r, c) ? 1 : 0))));
    const fmt = bchFormat(m);
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> i) & 1;
      if (i < 6) cand[i][8] = bit;
      else if (i === 6) cand[7][8] = bit;
      else if (i === 7) cand[8][8] = bit;
      else if (i === 8) cand[8][7] = bit;
      else cand[8][14 - i] = bit;

      if (i < 8) cand[8][size - 1 - i] = bit;
      else cand[size - 15 + i][8] = bit;
    }

    let pen = 0;
    for (let r = 0; r < size; r++) {
      let runR = 1, runC = 1;
      for (let c = 1; c < size; c++) {
        if (cand[r][c] === cand[r][c - 1]) { runR++; if (runR === 5) pen += 3; else if (runR > 5) pen++; } else runR = 1;
        if (cand[c][r] === cand[c - 1][r]) { runC++; if (runC === 5) pen += 3; else if (runC > 5) pen++; } else runC = 1;
      }
    }
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const s = cand[r][c] + cand[r][c + 1] + cand[r + 1][c] + cand[r + 1][c + 1];
        if (s === 0 || s === 4) pen += 3;
      }
    }
    let dark = 0;
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) dark += cand[r][c];
    pen += Math.floor(Math.abs(dark * 100 / (size * size) - 50) / 5) * 10;
    if (pen < bestPenalty) { bestPenalty = pen; bestGrid = cand; }
  }
  return bestGrid;
};
