// The World Today — 26 November 2026 in one image.
// Entry for make.fun's "Sum up 26 November's world news in one image"
// bounty (news-image-20261126), harness program/v1, Node 22, standard
// library only.
//
// The entry is a single image: entry.png beside this file, a broadsheet
// front page summing up the day's world news. It was typeset as
// frontpage.html and rendered to PNG by tools/render.mjs; this program's
// job is the hand-in the bounty asks for — copy the image, untouched, to
// entry.png in the output directory (MAKEFUN_OUTPUT_DIR, or /output in
// the grader's container):
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Before copying, the image is checked against the gate the sealed
// scorer applies: a whole PNG (or JPEG), at most 1 MiB, at most
// 1024 x 1024 pixels. Anything else is a build error, not an entry.

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const GATE = { maxBytes: 1048576, maxWidth: 1024, maxHeight: 1024 };
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function imageInfo(bytes) {
  // PNG: signature, then the IHDR chunk carries width and height.
  if (PNG_SIGNATURE.every((b, i) => bytes[i] === b)) {
    return {
      format: 'PNG',
      width: bytes.readUInt32BE(16),
      height: bytes.readUInt32BE(20),
    };
  }
  // JPEG: SOI, then walk the segments to the start-of-frame marker.
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    let at = 2;
    while (at + 9 < bytes.length) {
      if (bytes[at] !== 0xff) break;
      const marker = bytes[at + 1];
      if (marker >= 0xc0 && marker <= 0xc3) {
        return { format: 'JPEG', width: bytes.readUInt16BE(at + 7), height: bytes.readUInt16BE(at + 5) };
      }
      at += 2 + bytes.readUInt16BE(at + 2);
    }
  }
  throw new Error('entry.png is neither a PNG nor a JPEG (the gate tells them apart by their first bytes)');
}

const source = new URL('./entry.png', import.meta.url);
const image = readFileSync(source);
const { format, width, height } = imageInfo(image);

if (image.length > GATE.maxBytes) {
  throw new Error(`entry.png is ${image.length} bytes, over the gate's ${GATE.maxBytes}`);
}
if (width > GATE.maxWidth || height > GATE.maxHeight) {
  throw new Error(`entry.png is ${width}x${height}, over the gate's ${GATE.maxWidth}x${GATE.maxHeight}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
copyFileSync(source, join(outDir, 'entry.png'));
console.log(`The World Today, Thursday 26 November 2026: ${format} ${width}x${height}, ${image.length} bytes -> ${join(outDir, 'entry.png')}`);
