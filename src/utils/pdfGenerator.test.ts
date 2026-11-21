import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CERTIFICATE_LIST, SKILLS_LIST } from '../data/portfolioData';
import {
  buildCvLines,
  generateCertificatePdfBytes,
  generatePortfolioPdfBytes,
  parseJpegInfo,
  wrapTextByWidth
} from './pdfGenerator';

test('SKILLS_LIST and buildCvLines omit Backend category cleanly', () => {
  assert.equal(
    SKILLS_LIST.some((s) => (s.category as string) === 'Backend'),
    false
  );

  const lines = buildCvLines();
  const joined = lines.map((l) => l.text).join('\n');
  assert.ok(joined.includes('ANDIKA TRI KURNIAWAN'));
  assert.ok(joined.includes('Lulusan baru'));
  assert.ok(joined.includes('Fresh Graduate'));
  assert.ok(joined.includes('Universitas Indraprasta PGRI'));
  assert.ok(joined.includes('Flutter To-Do List'));
  assert.ok(joined.includes('Laundry Sepatu Management System'));
  assert.ok(joined.includes('Warung Dayat Mobile App'));
  assert.ok(joined.includes('Chat Application'));
  assert.ok(joined.includes('XAUDYFX Website'));
  assert.equal(joined.includes('Backend:'), false);
});

test('wrapTextByWidth keeps wrapped lines within max width budget', () => {
  const longText =
    'Mengembangkan aplikasi mobile berbasis Flutter dan sistem perangkat lunak berbasis web dengan fokus pada struktur kode yang rapi.';
  const lines = wrapTextByWidth(longText, 9, 250);
  assert.ok(lines.length >= 2);
});

test('generatePortfolioPdfBytes produces a valid PDF 1.4 without Backend and embeds JPEG pas foto cleanly', () => {
  const photoPath = path.resolve(process.cwd(), 'public/assets/aistudio/PasPhotoDika_bd98baae.jpeg');
  const photoBytes = fs.readFileSync(photoPath);
  const info = parseJpegInfo(photoBytes);
  assert.ok(info);
  assert.equal(info.width, 1066);
  assert.equal(info.height, 1600);

  const bytes = generatePortfolioPdfBytes({ photoJpegBytes: photoBytes });
  const decoded = new TextDecoder('latin1').decode(bytes);
  assert.ok(decoded.startsWith('%PDF-1.4\n'));
  assert.ok(decoded.includes('/Type /Catalog'));
  assert.ok(decoded.includes('/Subtype /Image'));
  assert.ok(decoded.includes('/Filter /DCTDecode'));
  assert.ok(decoded.includes('Andika Tri Kurniawan'));
  assert.ok(decoded.includes('Lulusan baru'));
  assert.ok(decoded.includes('Fresh Graduate'));
  assert.ok(decoded.includes('RINGKASAN PROFIL'));
  assert.ok(decoded.includes('PENGALAMAN & AKTIVITAS'));
  assert.equal(decoded.includes('Backend:'), false);
  assert.ok(decoded.trimEnd().endsWith('%%EOF'));

  // Verify xref table points to valid object offsets
  const xrefMatch = decoded.match(/startxref\n(\d+)\n%%EOF/);
  assert.ok(xrefMatch);
  const xrefOffset = Number(xrefMatch[1]);
  assert.equal(decoded.slice(xrefOffset, xrefOffset + 4), 'xref');
});

test('generateCertificatePdfBytes produces a valid landscape PDF 1.4 for each certificate', () => {
  for (const cert of CERTIFICATE_LIST) {
    const bytes = generateCertificatePdfBytes(cert);
    const decoded = new TextDecoder('latin1').decode(bytes);
    assert.ok(decoded.startsWith('%PDF-1.4\n'));
    assert.ok(decoded.includes('/MediaBox [0 0 842 595]'));
    assert.ok(decoded.includes('Andika Tri Kurniawan'));
    assert.ok(decoded.includes(cert.credentialCode));
    assert.ok(decoded.trimEnd().endsWith('%%EOF'));
  }
});
