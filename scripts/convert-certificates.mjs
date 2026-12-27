import fs from 'node:fs/promises';
import path from 'node:path';
import { createCanvas } from '@napi-rs/canvas';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import sharp from 'sharp';

const CERT_DIR = path.resolve(process.cwd(), 'public', 'sertifikat');
const TARGET_WIDTH = 1200;

async function convertPdfToJpg(pdfPath, jpgPath) {
  const data = new Uint8Array(await fs.readFile(pdfPath));
  const loadingTask = getDocument({ data, useSystemFonts: true });
  const pdf = await loadingTask.promise;
  const page = await pdf.getPage(1);

  const baseViewport = page.getViewport({ scale: 1 });
  const scale = TARGET_WIDTH / baseViewport.width;
  const viewport = page.getViewport({ scale });

  const width = Math.round(viewport.width);
  const height = Math.round(viewport.height);
  const canvas = createCanvas(width, height);
  const context = canvas.getContext('2d');

  // Latar putih agar PDF transparan tetap terbaca jelas
  context.fillStyle = '#FFFFFF';
  context.fillRect(0, 0, width, height);

  await page.render({ canvasContext: context, viewport }).promise;

  const pngBuffer = canvas.toBuffer('image/png');
  await sharp(pngBuffer)
    .resize({ width: TARGET_WIDTH, withoutEnlargement: false })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(jpgPath);

  if (typeof pdf.destroy === 'function') {
    await pdf.destroy();
  } else if (typeof loadingTask.destroy === 'function') {
    await loadingTask.destroy();
  }
}

async function main() {
  try {
    await fs.access(CERT_DIR);
  } catch {
    console.log('[convert-certificates] Folder public/sertifikat belum ada, dilewati.');
    return;
  }

  const entries = await fs.readdir(CERT_DIR, { withFileTypes: true });
  const pdfFiles = entries
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.pdf'))
    .map((entry) => entry.name);

  if (pdfFiles.length === 0) {
    console.log('[convert-certificates] Tidak ada file PDF di public/sertifikat/.');
    return;
  }

  for (const fileName of pdfFiles) {
    const pdfPath = path.join(CERT_DIR, fileName);
    const jpgName = fileName.replace(/\.pdf$/i, '.jpg');
    const jpgPath = path.join(CERT_DIR, jpgName);

    let needsRender = true;
    try {
      const [pdfStat, jpgStat] = await Promise.all([
        fs.stat(pdfPath),
        fs.stat(jpgPath),
      ]);
      if (jpgStat.mtimeMs >= pdfStat.mtimeMs) {
        needsRender = false;
      }
    } catch {
      needsRender = true;
    }

    if (!needsRender) {
      console.log(`[convert-certificates] Skip (up to date): ${jpgName}`);
      continue;
    }

    console.log(`[convert-certificates] Render ${fileName} -> ${jpgName}`);
    await convertPdfToJpg(pdfPath, jpgPath);
  }
}

main().catch((err) => {
  console.error('[convert-certificates] Error:', err);
  process.exit(1);
});
