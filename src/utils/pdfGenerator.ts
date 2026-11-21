import {
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PROFILE_DATA,
  PROJECTS_LIST,
  SKILLS_LIST,
  type CertificateItem
} from '../data/portfolioData';

export interface PdfLineItem {
  text: string;
  size: number;
  bold?: boolean;
  gapAfter?: number;
}

export interface PortfolioPdfOptions {
  photoJpegBytes?: Uint8Array | null;
}

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const MARGIN_X = 46;
const RIGHT_X = PAGE_WIDTH - MARGIN_X; // 549
const CONTENT_W = RIGHT_X - MARGIN_X; // 503
const TOP_Y = 796;
const BOTTOM_Y = 48;

// Colors matching #cv-printable-sheet (Slate 900, Sky 700, Slate 700, Slate 600, Slate 500, Slate 200)
const COLOR_SLATE_900 = '0.059 0.090 0.165';
const COLOR_SKY_700 = '0.012 0.412 0.631';
const COLOR_SLATE_700 = '0.200 0.255 0.333';
const COLOR_SLATE_600 = '0.278 0.333 0.412';
const COLOR_SLATE_500 = '0.392 0.455 0.545';
const COLOR_SLATE_200 = '0.886 0.910 0.941';

function encodeWinAnsiBytes(input: string): Uint8Array {
  const bytes: number[] = [];
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code >= 0x20 && code <= 0x7e) {
      bytes.push(code);
    } else if (code === 0x0a || code === 0x0d || code === 0x09) {
      bytes.push(code);
    } else if (code === 0x00b7) {
      bytes.push(0xb7); // middle dot ·
    } else if (code === 0x2013) {
      bytes.push(0x96); // en dash –
    } else if (code === 0x2014) {
      bytes.push(0x97); // em dash —
    } else if (code >= 0x00a0 && code <= 0x00ff) {
      bytes.push(code);
    } else {
      bytes.push(0x20);
    }
  }
  return new Uint8Array(bytes);
}

function escapePdfString(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function estimateCharWidthRatio(ch: string, bold: boolean): number {
  let ratio = 0.62;
  if ('iIljtf.,;:\'|! '.includes(ch)) {
    ratio = 0.34;
  } else if ('mwMW@%&'.includes(ch)) {
    ratio = 0.94;
  } else if (ch >= 'A' && ch <= 'Z') {
    ratio = 0.76;
  } else if (ch >= '0' && ch <= '9') {
    ratio = 0.64;
  } else if (ch === '–' || ch === '—' || ch === '-') {
    ratio = 0.48;
  }
  return (bold ? ratio * 1.1 : ratio) * 1.06;
}

export function measureHelveticaPt(text: string, fontSize: number, bold = false): number {
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum += estimateCharWidthRatio(text[i], bold);
  }
  return sum * fontSize;
}

export function wrapTextByWidth(
  text: string,
  fontSize: number,
  maxWidthPt: number,
  bold = false
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (!current || measureHelveticaPt(candidate, fontSize, bold) <= maxWidthPt) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }

  if (current) {
    lines.push(current);
  }
  return lines;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

interface JpegInfo {
  width: number;
  height: number;
  colorSpace: '/DeviceRGB' | '/DeviceGray';
}

export function parseJpegInfo(bytes: Uint8Array): JpegInfo | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    return null;
  }

  let offset = 2;
  while (offset + 8 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = bytes[offset + 1];
    if (marker === 0xff) {
      offset++;
      continue;
    }
    // Standalone markers without length
    if (marker === 0x00 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) {
      offset += 2;
      continue;
    }

    const segmentLength = (bytes[offset + 2] << 8) | bytes[offset + 3];
    if (segmentLength < 2 || offset + 2 + segmentLength > bytes.length) {
      break;
    }

    // SOF0 (0xC0), SOF1 (0xC1), SOF2 (0xC2)
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      if (offset + 9 < bytes.length) {
        const height = (bytes[offset + 5] << 8) | bytes[offset + 6];
        const width = (bytes[offset + 7] << 8) | bytes[offset + 8];
        const components = bytes[offset + 9];
        if (width > 0 && height > 0) {
          return {
            width,
            height,
            colorSpace: components === 1 ? '/DeviceGray' : '/DeviceRGB'
          };
        }
      }
      return null;
    }

    offset += 2 + segmentLength;
  }

  return null;
}

function concatUint8Arrays(chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const chunk of chunks) {
    total += chunk.byteLength;
  }
  const result = new Uint8Array(total);
  let pos = 0;
  for (const chunk of chunks) {
    result.set(chunk, pos);
    pos += chunk.byteLength;
  }
  return result;
}

export function buildCvLines(): PdfLineItem[] {
  const lines: PdfLineItem[] = [];

  lines.push({ text: PROFILE_DATA.name.toUpperCase(), size: 18, bold: true, gapAfter: 4 });
  lines.push({ text: `${PROFILE_DATA.headline} | ${PROFILE_DATA.location}`, size: 10, gapAfter: 2 });
  lines.push({
    text: `${PROFILE_DATA.location} · ${PROFILE_DATA.email} · ${PROFILE_DATA.githubHandle} · ${PROFILE_DATA.linkedinHandle}`,
    size: 8.5,
    gapAfter: 10
  });

  lines.push({ text: 'RINGKASAN PROFIL', size: 9, bold: true, gapAfter: 4 });
  for (const l of wrapTextByWidth(PROFILE_DATA.summary, 9, CONTENT_W)) {
    lines.push({ text: l, size: 9, gapAfter: 3 });
  }
  lines.push({ text: '', size: 8, gapAfter: 6 });

  lines.push({ text: 'PENDIDIKAN', size: 9, bold: true, gapAfter: 4 });
  for (const edu of EDUCATION_LIST) {
    lines.push({
      text: `${edu.institution} — ${edu.degree} ${edu.program}`,
      size: 9.5,
      bold: true,
      gapAfter: 2
    });
    lines.push({ text: `Status: ${edu.status} (${edu.period})`, size: 8.5, gapAfter: 4 });
  }
  lines.push({ text: '', size: 8, gapAfter: 6 });

  lines.push({ text: 'KETERAMPILAN TEKNIS', size: 9, bold: true, gapAfter: 4 });
  const categories = ['Mobile', 'Frontend', 'Database', 'Tools'] as const;
  for (const cat of categories) {
    const items = SKILLS_LIST.filter((s) => s.category === cat)
      .map((s) => s.name)
      .join(', ');
    if (items) {
      lines.push({ text: `${cat}: ${items}`, size: 9, gapAfter: 3 });
    }
  }
  lines.push({ text: '', size: 8, gapAfter: 6 });

  lines.push({ text: 'PROYEK PORTOFOLIO', size: 9, bold: true, gapAfter: 4 });
  for (const proj of PROJECTS_LIST) {
    lines.push({
      text: `${proj.title} (${proj.category} · ${proj.status} · ${proj.year})`,
      size: 9.5,
      bold: true,
      gapAfter: 2
    });
    for (const l of wrapTextByWidth(`${proj.summary} (${proj.technologies.join(', ')})`, 8.5, CONTENT_W)) {
      lines.push({ text: l, size: 8.5, gapAfter: 2.5 });
    }
    lines.push({ text: '', size: 6, gapAfter: 4 });
  }

  lines.push({ text: 'PENGALAMAN & AKTIVITAS', size: 9, bold: true, gapAfter: 4 });
  for (const exp of EXPERIENCE_LIST) {
    lines.push({
      text: `${exp.title} — ${exp.organization} (${exp.period})`,
      size: 9.5,
      bold: true,
      gapAfter: 2
    });
    for (const l of wrapTextByWidth(exp.description, 8.5, CONTENT_W)) {
      lines.push({ text: l, size: 8.5, gapAfter: 2.5 });
    }
    lines.push({ text: '', size: 6, gapAfter: 4 });
  }

  return lines;
}

class CvPdfLayoutEngine {
  public readonly pages: string[][] = [[]];
  private y = TOP_Y;

  private get ops(): string[] {
    return this.pages[this.pages.length - 1];
  }

  public ensureSpace(neededPt: number): void {
    if (this.y - neededPt < BOTTOM_Y) {
      this.pages.push([]);
      this.y = TOP_Y;
    }
  }

  public advance(deltaPt: number): void {
    this.y -= deltaPt;
  }

  public get currentY(): number {
    return this.y;
  }

  public setY(nextY: number): void {
    this.y = nextY;
  }

  public drawText(
    text: string,
    x: number,
    y: number,
    size: number,
    color: string,
    bold = false
  ): void {
    const font = bold ? '/F2' : '/F1';
    this.ops.push('BT');
    this.ops.push(`${color} rg`);
    this.ops.push(`${font} ${size} Tf`);
    this.ops.push(`1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm`);
    this.ops.push(`(${escapePdfString(text)}) Tj`);
    this.ops.push('ET');
  }

  public drawInlineBoldRegular(
    boldPrefix: string,
    regularText: string,
    x: number,
    y: number,
    size: number,
    boldColor: string,
    regularColor: string
  ): void {
    this.ops.push('BT');
    this.ops.push(`1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm`);
    this.ops.push(`${boldColor} rg`);
    this.ops.push(`/F2 ${size} Tf`);
    this.ops.push(`(${escapePdfString(boldPrefix)}) Tj`);
    this.ops.push(`${regularColor} rg`);
    this.ops.push(`/F1 ${size} Tf`);
    this.ops.push(`(${escapePdfString(regularText)}) Tj`);
    this.ops.push('ET');
  }

  public drawRightAlignedText(
    text: string,
    rightX: number,
    y: number,
    size: number,
    color: string,
    bold = false
  ): void {
    const width = measureHelveticaPt(text, size, bold);
    this.drawText(text, rightX - width, y, size, color, bold);
  }

  public drawRule(y: number): void {
    this.ops.push(`${COLOR_SLATE_200} RG`);
    this.ops.push('0.75 w');
    this.ops.push(`${MARGIN_X} ${y.toFixed(2)} m ${RIGHT_X} ${y.toFixed(2)} l S`);
  }

  public drawSectionHeading(title: string): void {
    this.ensureSpace(24);
    this.drawText(title, MARGIN_X, this.y, 8.5, COLOR_SLATE_500, true);
    this.y -= 14;
  }

  public drawPhotoBox(hasPhotoImage: boolean): void {
    const boxW = 54;
    const boxH = 72;
    const boxX = RIGHT_X - boxW;
    const boxY = TOP_Y - boxH + 10;

    if (hasPhotoImage) {
      this.ops.push('q');
      this.ops.push(`${boxW} 0 0 ${boxH} ${boxX} ${boxY} cm`);
      this.ops.push('/Im1 Do');
      this.ops.push('Q');
    } else {
      this.ops.push('0.945 0.961 0.976 rg');
      this.ops.push(`${boxX} ${boxY} ${boxW} ${boxH} re f`);
      const label = PROFILE_DATA.initials;
      const w = measureHelveticaPt(label, 12, true);
      this.drawText(label, boxX + (boxW - w) / 2, boxY + boxH / 2 - 4, 12, COLOR_SKY_700, true);
    }

    this.ops.push(`${COLOR_SLATE_200} RG`);
    this.ops.push('0.75 w');
    this.ops.push(`${boxX} ${boxY} ${boxW} ${boxH} re S`);
  }
}

/**
 * Generates a structured, print-aligned A4 PDF 1.4 CV matching the
 * ResumeModal (#cv-printable-sheet) layout, including the formal pas foto
 * when JPEG bytes are provided and automatic pagination if content overflows.
 */
export function generatePortfolioPdfBytes(options: PortfolioPdfOptions = {}): Uint8Array {
  const jpegInfo = options.photoJpegBytes ? parseJpegInfo(options.photoJpegBytes) : null;
  const hasPhoto = Boolean(jpegInfo && options.photoJpegBytes);

  const layout = new CvPdfLayoutEngine();

  // 1. Header matching #cv-printable-sheet
  const headerMaxWidth = CONTENT_W - 72; // leave clean room for 54pt photo + 18pt gutter
  layout.drawPhotoBox(hasPhoto);

  layout.drawText(PROFILE_DATA.name, MARGIN_X, layout.currentY - 4, 18.5, COLOR_SLATE_900, true);
  layout.advance(21);

  layout.drawText(PROFILE_DATA.headline, MARGIN_X, layout.currentY, 10.5, COLOR_SKY_700, true);
  layout.advance(14);

  const contactLine = `${PROFILE_DATA.location} · ${PROFILE_DATA.email} · ${PROFILE_DATA.githubHandle} · ${PROFILE_DATA.linkedinHandle}`;
  const contactLines = wrapTextByWidth(contactLine, 8.5, headerMaxWidth);
  for (const line of contactLines) {
    layout.drawText(line, MARGIN_X, layout.currentY, 8.5, COLOR_SLATE_600, false);
    layout.advance(11.5);
  }

  const minHeaderBottomY = TOP_Y - 72; // align below photo bottom
  layout.setY(Math.min(layout.currentY, minHeaderBottomY));
  layout.drawRule(layout.currentY);
  layout.advance(18);

  // 2. Ringkasan Profil
  layout.drawSectionHeading('RINGKASAN PROFIL');
  const summaryLines = wrapTextByWidth(PROFILE_DATA.summary, 9, CONTENT_W);
  for (const line of summaryLines) {
    layout.ensureSpace(14);
    layout.drawText(line, MARGIN_X, layout.currentY, 9, COLOR_SLATE_700, false);
    layout.advance(12.5);
  }
  layout.advance(10);

  // 3. Pendidikan
  layout.drawSectionHeading('PENDIDIKAN');
  for (const edu of EDUCATION_LIST) {
    const eduTitle = `${edu.institution} — ${edu.degree} ${edu.program}`;
    const periodWidth = measureHelveticaPt(edu.period, 8, false);
    const titleLines = wrapTextByWidth(eduTitle, 9.5, CONTENT_W - periodWidth - 28, true);
    layout.ensureSpace(titleLines.length * 12.5 + 16);
    titleLines.forEach((line, idx) => {
      layout.drawText(line, MARGIN_X, layout.currentY, 9.5, COLOR_SLATE_900, true);
      if (idx === 0) {
        layout.drawRightAlignedText(edu.period, RIGHT_X, layout.currentY, 8, COLOR_SLATE_500, false);
      }
      layout.advance(12.5);
    });
    layout.drawText(`Status: ${edu.status}`, MARGIN_X, layout.currentY, 8.5, COLOR_SLATE_600, false);
    layout.advance(14);
  }
  layout.advance(8);

  // 4. Keterampilan Teknis (2-column grid matching ResumeModal, excluding Backend)
  layout.drawSectionHeading('KETERAMPILAN TEKNIS');
  const skillGroups = ['Mobile', 'Frontend', 'Database', 'Tools'] as const;
  const colPositions = [MARGIN_X, MARGIN_X + 258];
  const colMaxWidth = 242;

  for (let i = 0; i < skillGroups.length; i += 2) {
    const pair = skillGroups.slice(i, i + 2);
    let maxLinesInRow = 1;

    const prepared = pair.map((cat, idx) => {
      const items = SKILLS_LIST.filter((s) => s.category === cat)
        .map((s) => s.name)
        .join(', ');
      const label = `${cat}: `;
      const labelWidth = measureHelveticaPt(label, 8.5, true);
      const itemLines = wrapTextByWidth(items, 8.5, colMaxWidth - labelWidth);
      maxLinesInRow = Math.max(maxLinesInRow, itemLines.length || 1);
      return { x: colPositions[idx], label, labelWidth, itemLines };
    });

    layout.ensureSpace(maxLinesInRow * 12 + 4);
    const rowStartY = layout.currentY;

    for (const cell of prepared) {
      cell.itemLines.forEach((lineText, lineIdx) => {
        const drawY = rowStartY - lineIdx * 11.5;
        if (lineIdx === 0) {
          layout.drawInlineBoldRegular(
            cell.label,
            lineText,
            cell.x,
            drawY,
            8.5,
            COLOR_SLATE_900,
            COLOR_SLATE_700
          );
        } else {
          layout.drawText(lineText, cell.x, drawY, 8.5, COLOR_SLATE_700, false);
        }
      });
    }

    layout.advance(maxLinesInRow * 12 + 5);
  }
  layout.advance(10);

  // 5. Proyek Portofolio
  layout.drawSectionHeading('PROYEK PORTOFOLIO');
  for (const proj of PROJECTS_LIST) {
    const metaText = `${proj.category} · ${proj.status} · ${proj.year}`;
    const metaWidth = measureHelveticaPt(metaText, 8, false);
    const titleMaxWidth = CONTENT_W - metaWidth - 28;
    const titleLines = wrapTextByWidth(proj.title, 9.5, titleMaxWidth, true);
    const bodyLines = wrapTextByWidth(
      `${proj.summary} (${proj.technologies.join(', ')})`,
      8.5,
      CONTENT_W - 6
    );

    const needed = titleLines.length * 12.5 + bodyLines.length * 11.5 + 8;
    layout.ensureSpace(needed);

    titleLines.forEach((line, idx) => {
      layout.drawText(line, MARGIN_X, layout.currentY, 9.5, COLOR_SLATE_900, true);
      if (idx === 0) {
        layout.drawRightAlignedText(metaText, RIGHT_X, layout.currentY, 8, COLOR_SLATE_500, false);
      }
      layout.advance(12);
    });

    for (const line of bodyLines) {
      layout.drawText(line, MARGIN_X, layout.currentY, 8.5, COLOR_SLATE_700, false);
      layout.advance(11.5);
    }
    layout.advance(6);
  }
  layout.advance(6);

  // 6. Pengalaman & Aktivitas
  layout.drawSectionHeading('PENGALAMAN & AKTIVITAS');
  for (const exp of EXPERIENCE_LIST) {
    const periodWidth = measureHelveticaPt(exp.period, 8, false);
    const titleMaxWidth = CONTENT_W - periodWidth - 28;
    const titleLines = wrapTextByWidth(
      `${exp.title} — ${exp.organization}`,
      9.5,
      titleMaxWidth,
      true
    );
    const bodyLines = wrapTextByWidth(exp.description, 8.5, CONTENT_W - 6);

    const needed = titleLines.length * 12.5 + bodyLines.length * 11.5 + 8;
    layout.ensureSpace(needed);

    titleLines.forEach((line, idx) => {
      layout.drawText(line, MARGIN_X, layout.currentY, 9.5, COLOR_SLATE_900, true);
      if (idx === 0) {
        layout.drawRightAlignedText(exp.period, RIGHT_X, layout.currentY, 8, COLOR_SLATE_500, false);
      }
      layout.advance(12);
    });

    for (const line of bodyLines) {
      layout.drawText(line, MARGIN_X, layout.currentY, 8.5, COLOR_SLATE_700, false);
      layout.advance(11.5);
    }
    layout.advance(6);
  }

  // Assemble PDF binary objects cleanly (supports multi-page + JPEG XObject)
  const pageCount = layout.pages.length;
  // Object numbering:
  // 1: Catalog, 2: Pages, 3: Font F1, 4: Font F2
  // Optional 5: Image XObject (/Im1) if hasPhoto
  // Then for each page i: Page object + Contents stream object
  const imageObjId = hasPhoto ? 5 : null;
  const firstPageObjId = hasPhoto ? 6 : 5;
  const pageObjIds: number[] = [];

  for (let i = 0; i < pageCount; i++) {
    pageObjIds.push(firstPageObjId + i * 2);
  }

  const objects: Uint8Array[] = [];

  objects.push(
    encodeWinAnsiBytes('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')
  );
  objects.push(
    encodeWinAnsiBytes(
      `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>\nendobj\n`
    )
  );
  objects.push(
    encodeWinAnsiBytes(
      '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
    )
  );
  objects.push(
    encodeWinAnsiBytes(
      '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
    )
  );

  if (hasPhoto && jpegInfo && options.photoJpegBytes && imageObjId) {
    const imgHeader = encodeWinAnsiBytes(
      `${imageObjId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${jpegInfo.width} /Height ${jpegInfo.height} /ColorSpace ${jpegInfo.colorSpace} /BitsPerComponent 8 /Filter /DCTDecode /Length ${options.photoJpegBytes.byteLength} >>\nstream\n`
    );
    const imgFooter = encodeWinAnsiBytes('\nendstream\nendobj\n');
    objects.push(concatUint8Arrays([imgHeader, options.photoJpegBytes, imgFooter]));
  }

  const xObjectRes = imageObjId ? ` /XObject << /Im1 ${imageObjId} 0 R >>` : '';

  for (let i = 0; i < pageCount; i++) {
    const pageId = firstPageObjId + i * 2;
    const contentId = pageId + 1;
    const streamBytes = encodeWinAnsiBytes(layout.pages[i].join('\n'));

    objects.push(
      encodeWinAnsiBytes(
        `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${xObjectRes} >> /Contents ${contentId} 0 R >>\nendobj\n`
      )
    );
    objects.push(
      concatUint8Arrays([
        encodeWinAnsiBytes(`${contentId} 0 obj\n<< /Length ${streamBytes.byteLength} >>\nstream\n`),
        streamBytes,
        encodeWinAnsiBytes('\nendstream\nendobj\n')
      ])
    );
  }

  const chunks: Uint8Array[] = [encodeWinAnsiBytes('%PDF-1.4\n')];
  let byteOffset = chunks[0].byteLength;
  const offsets: number[] = [0];

  for (const objBytes of objects) {
    offsets.push(byteOffset);
    chunks.push(objBytes);
    byteOffset += objBytes.byteLength;
  }

  const xrefStart = byteOffset;
  const xrefLines = [`xref\n0 ${objects.length + 1}\n`, '0000000000 65535 f \n'];
  for (let i = 1; i <= objects.length; i++) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  xrefLines.push(
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  );
  chunks.push(encodeWinAnsiBytes(xrefLines.join('')));

  return concatUint8Arrays(chunks);
}

async function fetchProfilePhotoJpeg(): Promise<Uint8Array | null> {
  if (typeof fetch !== 'function' || !PROFILE_DATA.photoUrl) {
    return null;
  }
  try {
    const res = await fetch(PROFILE_DATA.photoUrl);
    if (!res.ok) return null;
    const buffer = await res.arrayBuffer();
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

export async function downloadPortfolioPdf(): Promise<void> {
  const photoJpegBytes = await fetchProfilePhotoJpeg();
  const bytes = generatePortfolioPdfBytes({ photoJpegBytes });
  const arrayBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(arrayBuffer).set(bytes);
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'CV_Andika_Tri_Kurniawan.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generates a valid A4 Landscape (842 x 595 pt) PDF 1.4 certificate document
 * with decorative frame borders, recipient name, program title, issuer, and topics.
 */
export function generateCertificatePdfBytes(cert: CertificateItem): Uint8Array {
  const ops: string[] = [];

  // Outer navy border & inner accent border
  ops.push('0.059 0.090 0.165 RG');
  ops.push('2.5 w');
  ops.push('36 36 770 523 re S');
  ops.push('0.008 0.518 0.780 RG');
  ops.push('1 w');
  ops.push('46 46 750 503 re S');

  // Text content
  ops.push('BT');
  ops.push('0.008 0.518 0.780 rg');
  ops.push('/F2 11 Tf');
  ops.push('1 0 0 1 78 500 Tm');
  ops.push(
    `(${escapePdfString(cert.credentialStatus.toUpperCase())} | ${escapePdfString(cert.credentialCode)}) Tj`
  );

  ops.push('0.059 0.090 0.165 rg');
  ops.push('/F2 24 Tf');
  ops.push('1 0 0 1 78 462 Tm');
  ops.push('(SERTIFIKAT & REKAM PELATIHAN) Tj');

  ops.push('0.278 0.333 0.412 rg');
  ops.push('/F1 12 Tf');
  ops.push('1 0 0 1 78 424 Tm');
  ops.push('(Diberikan sebagai bukti dokumentasi kompetensi kepada:) Tj');

  ops.push('0.059 0.090 0.165 rg');
  ops.push('/F2 26 Tf');
  ops.push('1 0 0 1 78 386 Tm');
  ops.push(`(${escapePdfString(PROFILE_DATA.name)}) Tj`);

  ops.push('0.278 0.333 0.412 rg');
  ops.push('/F1 11 Tf');
  ops.push('1 0 0 1 78 358 Tm');
  ops.push(
    `(${escapePdfString(PROFILE_DATA.program)} - ${escapePdfString(PROFILE_DATA.institution)}) Tj`
  );

  ops.push('0.059 0.090 0.165 rg');
  ops.push('/F2 16 Tf');
  let y = 312;
  for (const titleLine of wrapText(cert.title, 66)) {
    ops.push(`1 0 0 1 78 ${y} Tm`);
    ops.push(`(${escapePdfString(titleLine)}) Tj`);
    y -= 22;
  }

  ops.push('0.200 0.255 0.333 rg');
  ops.push('/F1 11.5 Tf');
  y -= 8;
  for (const summaryLine of wrapText(cert.summary, 86)) {
    ops.push(`1 0 0 1 78 ${y} Tm`);
    ops.push(`(${escapePdfString(summaryLine)}) Tj`);
    y -= 17;
  }

  ops.push('0.008 0.518 0.780 rg');
  ops.push('/F2 10.5 Tf');
  ops.push(`1 0 0 1 78 ${Math.max(150, y - 16)} Tm`);
  ops.push(`(Materi Utama: ${escapePdfString(cert.topics.join(' | '))}) Tj`);

  ops.push('0.278 0.333 0.412 rg');
  ops.push('/F1 10.5 Tf');
  ops.push('1 0 0 1 78 96 Tm');
  ops.push(`(Penyelenggara: ${escapePdfString(cert.issuer)}) Tj`);
  ops.push('1 0 0 1 78 78 Tm');
  ops.push(
    `(Tahun: ${escapePdfString(cert.date)} | Kode Referensi: ${escapePdfString(cert.credentialCode)}) Tj`
  );
  ops.push('ET');

  const streamBytes = encodeWinAnsiBytes(ops.join('\n'));
  const objects: Uint8Array[] = [
    encodeWinAnsiBytes('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'),
    encodeWinAnsiBytes('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n'),
    encodeWinAnsiBytes(
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n'
    ),
    encodeWinAnsiBytes(
      '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
    ),
    encodeWinAnsiBytes(
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
    ),
    concatUint8Arrays([
      encodeWinAnsiBytes(`6 0 obj\n<< /Length ${streamBytes.byteLength} >>\nstream\n`),
      streamBytes,
      encodeWinAnsiBytes('\nendstream\nendobj\n')
    ])
  ];

  const chunks: Uint8Array[] = [encodeWinAnsiBytes('%PDF-1.4\n')];
  let byteOffset = chunks[0].byteLength;
  const offsets: number[] = [0];

  for (const objBytes of objects) {
    offsets.push(byteOffset);
    chunks.push(objBytes);
    byteOffset += objBytes.byteLength;
  }

  const xrefStart = byteOffset;
  const xrefLines = [`xref\n0 ${objects.length + 1}\n`, '0000000000 65535 f \n'];
  for (let i = 1; i <= objects.length; i++) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  xrefLines.push(
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`
  );
  chunks.push(encodeWinAnsiBytes(xrefLines.join('')));

  return concatUint8Arrays(chunks);
}

export function createCertificatePdfBlobUrl(cert: CertificateItem): string {
  const bytes = generateCertificatePdfBytes(cert);
  const arrayBuffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(arrayBuffer).set(bytes);
  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  return URL.createObjectURL(blob);
}

export function downloadCertificatePdf(cert: CertificateItem): void {
  const url = createCertificatePdfBlobUrl(cert);
  const link = document.createElement('a');
  link.href = url;
  link.download = cert.pdfFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
