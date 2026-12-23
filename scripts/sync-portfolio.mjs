/**
 * Syncs the newest portfolio PDF from OneDrive into the website:
 *  1. Copies the PDF to `public/Oliver-Emery-Portfolio.pdf` (for the Download button)
 *  2. Re-renders each project's PDF pages into crisp WebP slides in `public/portfolio/`
 *
 * Usage:
 *   npm run sync-portfolio
 *   npm run sync-portfolio -- "C:\path\to\custom.pdf"
 */
import fs from 'node:fs';
import path from 'node:path';
import * as mupdf from 'mupdf';
import sharp from 'sharp';

const ONEDRIVE_DIR = 'C:\\Users\\Oliem\\OneDrive\\Porfolio';
const TARGET_PDF = path.resolve('public', 'Oliver-Emery-Portfolio.pdf');
const OUT_BASE = path.resolve('public', 'portfolio');

// Update these 1-based PDF page numbers if you add or remove pages in a project
const PROJECT_PAGES = [
  { folder: '01-amazon-stack', pages: [4, 5, 6, 7, 8] },
  { folder: '02-nourixa', pages: [9, 10, 11, 12, 13, 14] },
  { folder: '03-alpkit', pages: [16, 17, 18, 19, 20, 21] },
];

function findSourcePdf() {
  const customArg = process.argv[2];
  if (customArg) {
    const resolved = path.resolve(customArg);
    if (!fs.existsSync(resolved)) {
      throw new Error(`PDF not found at: ${resolved}`);
    }
    return resolved;
  }

  if (!fs.existsSync(ONEDRIVE_DIR)) {
    throw new Error(`OneDrive portfolio folder not found: ${ONEDRIVE_DIR}`);
  }

  const pdfs = fs
    .readdirSync(ONEDRIVE_DIR)
    .filter((name) => name.toLowerCase().endsWith('.pdf'))
    .map((name) => {
      const fullPath = path.join(ONEDRIVE_DIR, name);
      return { fullPath, mtimeMs: fs.statSync(fullPath).mtimeMs };
    })
    .sort((a, b) => b.mtimeMs - a.mtimeMs);

  if (pdfs.length === 0) {
    throw new Error(`No .pdf files found in ${ONEDRIVE_DIR}`);
  }

  return pdfs[0].fullPath;
}

async function run() {
  const sourcePdf = findSourcePdf();
  console.log(`\nSource PDF: ${sourcePdf}`);

  // 1. Update downloadable PDF
  fs.mkdirSync(path.dirname(TARGET_PDF), { recursive: true });
  fs.copyFileSync(sourcePdf, TARGET_PDF);
  console.log(`Updated:    ${TARGET_PDF}`);

  // 2. Render each project's slides to WebP
  const data = fs.readFileSync(sourcePdf);
  const doc = mupdf.Document.openDocument(data, 'application/pdf');
  const totalPages = doc.countPages();
  console.log(`PDF pages:  ${totalPages}\n`);

  for (const group of PROJECT_PAGES) {
    const destDir = path.join(OUT_BASE, group.folder);
    fs.mkdirSync(destDir, { recursive: true });

    for (let idx = 0; idx < group.pages.length; idx++) {
      const pageNum = group.pages[idx];
      if (pageNum < 1 || pageNum > totalPages) {
        console.warn(`Skipping ${group.folder}: PDF page ${pageNum} out of range (1–${totalPages})`);
        continue;
      }

      const page = doc.loadPage(pageNum - 1);
      const bounds = page.getBounds();
      const widthPt = bounds[2] - bounds[0];
      const scale = 2200 / widthPt;
      const pixmap = page.toPixmap(
        mupdf.Matrix.scale(scale, scale),
        mupdf.ColorSpace.DeviceRGB,
        false,
        true,
      );

      const destFile = path.join(destDir, `slide-${String(idx + 1).padStart(2, '0')}.webp`);
      await sharp(pixmap.asPNG())
        .resize({ width: 2000, withoutEnlargement: true })
        .webp({ quality: 88, effort: 5 })
        .toFile(destFile);

      const kb = Math.round(fs.statSync(destFile).size / 1024);
      console.log(`  ✓ ${group.folder}/slide-${String(idx + 1).padStart(2, '0')}.webp (PDF p.${pageNum}, ${kb} KB)`);
    }
  }

  console.log('\nDone! Commit & Push in GitHub Desktop to publish to Vercel.\n');
}

run().catch((err) => {
  console.error('\nSync failed:', err.message);
  process.exit(1);
});
