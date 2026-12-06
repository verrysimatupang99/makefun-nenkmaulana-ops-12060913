import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { pageHtml } from './document.ts';

const root = resolve(import.meta.dirname, '..');
const buildDir = resolve(root, 'build');
const assetsDir = resolve(root, 'assets');
const shotsDir = resolve(root, 'screenshots');
for (const dir of [buildDir, assetsDir, shotsDir]) mkdirSync(dir, { recursive: true });

const htmlPath = resolve(buildDir, 'page.html');
const capturePath = resolve(buildDir, 'capture.png');
const finalPath = resolve(assetsDir, 'front-page.png');
writeFileSync(htmlPath, pageHtml());

const chrome = process.env.CHROME_BIN ?? '/root/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome';
execFileSync(chrome, [
  '--headless',
  '--no-sandbox',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1024,1146',
  `--screenshot=${capturePath}`,
  pathToFileURL(htmlPath).href,
], { stdio: 'pipe' });

execFileSync('python3', [resolve(root, 'scripts/crop_png.py'), capturePath, finalPath, '1024', '1024'], { stdio: 'inherit' });
copyFileSync(finalPath, resolve(shotsDir, 'latest.png'));
console.log(`rendered ${finalPath}`);
