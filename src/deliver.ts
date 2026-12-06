import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

export interface ImageReport {
  width: number;
  height: number;
  bytes: number;
  path: string;
}

const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

export function inspectPng(path: string): ImageReport {
  const data = readFileSync(path);
  if (data.length < 33 || !data.subarray(0, 8).equals(pngMagic)) {
    throw new Error(`not a whole PNG: ${path}`);
  }
  if (data.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error(`missing leading IHDR chunk: ${path}`);
  }
  return {
    width: data.readUInt32BE(16),
    height: data.readUInt32BE(20),
    bytes: statSync(path).size,
    path,
  };
}

export function assertWithinCaps(report: ImageReport): void {
  if (report.width > 1024 || report.height > 1024) {
    throw new Error(`image exceeds 1024x1024 cap: ${report.width}x${report.height}`);
  }
  if (report.bytes > 1_048_576) {
    throw new Error(`image exceeds 1 MiB cap: ${report.bytes} bytes`);
  }
}

export function deliverEdition(outputDir: string): ImageReport {
  const source = resolve(import.meta.dirname, '../assets/front-page.png');
  if (!existsSync(source)) {
    throw new Error('assets/front-page.png has not been rendered');
  }
  assertWithinCaps(inspectPng(source));
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }
  const target = join(outputDir, 'entry.png');
  copyFileSync(source, target);
  const report = inspectPng(target);
  assertWithinCaps(report);
  return report;
}
