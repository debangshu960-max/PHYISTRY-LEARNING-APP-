import { jsPDF } from 'jspdf';

export interface BrandedPdfQuestion {
  index: number;
  section?: 'A' | 'B';
  topic?: string;
  question: string;
  diagramUrl?: string;
  options?: string[];
  correctIndex?: number;
  correctNumeric?: number;
  unitLabel?: string;
  solution?: string;
}

export interface BrandedTestPdfConfig {
  filename: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  maxMarks: number;
  markingScheme: string;
  instructions?: string[];
  questions: BrandedPdfQuestion[];
}

const BRAND_NAME = 'Physitry Learning';
const FOUNDER_LINE = '[Founder-Debangshu]';
const LOGO_URL = '/pwa-192x192.png';

const NAVY: [number, number, number] = [5, 11, 31];
const NAVY_MID: [number, number, number] = [14, 26, 61];
const GOLD: [number, number, number] = [245, 197, 66];
const GOLD_SOFT: [number, number, number] = [255, 225, 132];
const SLATE: [number, number, number] = [51, 65, 85];
const MUTED: [number, number, number] = [100, 116, 139];
const INK: [number, number, number] = [15, 23, 42];
const BORDER: [number, number, number] = [203, 213, 225];
const LIGHT_BG: [number, number, number] = [241, 245, 249];

function sanitizeForPdf(input: string): string {
  if (!input) return '';
  const map: Record<string, string> = {
    '\u2013': '-',
    '\u2014': '-',
    '\u2212': '-',
    '\u2018': "'",
    '\u2019': "'",
    '\u201C': '"',
    '\u201D': '"',
    '\u2026': '...',
    '\u00B7': ' | ',
    '\u2022': '-',
    '\u00D7': 'x',
    '\u00F7': '/',
    '\u00B1': '+/-',
    '\u00B0': ' deg',
    '\u03A9': ' ohm',
    '\u03BC': 'u',
    '\u00B5': 'u',
    '\u03C0': 'pi',
    '\u03B8': 'theta',
    '\u03C9': 'omega',
    '\u03B1': 'alpha',
    '\u03B2': 'beta',
    '\u03B3': 'gamma',
    '\u03B4': 'delta',
    '\u0394': 'Delta ',
    '\u03B5': 'epsilon',
    '\u03BB': 'lambda',
    '\u03C1': 'rho',
    '\u03C3': 'sigma',
    '\u03C4': 'tau',
    '\u03D5': 'phi',
    '\u03C6': 'phi',
    '\u03A6': 'Phi',
    '\u03BD': 'nu',
    '\u03B7': 'eta',
    '\u221A': 'sqrt',
    '\u221E': 'inf',
    '\u2248': '~',
    '\u2260': '!=',
    '\u2264': '<=',
    '\u2265': '>=',
    '\u226A': '<<',
    '\u226B': '>>',
    '\u221D': 'proportional to',
    '\u222B': 'integral ',
    '\u2202': 'd',
    '\u2192': '->',
    '\u21D2': '=>',
    '\u21CC': '<->',
    '\u2191': '^',
    '\u2193': 'v',
    '\u00BD': '1/2',
    '\u00BC': '1/4',
    '\u00BE': '3/4',
    '\u00B2': '^2',
    '\u00B3': '^3',
    '\u2074': '^4',
    '\u2075': '^5',
    '\u2076': '^6',
    '\u2077': '^7',
    '\u2078': '^8',
    '\u2079': '^9',
    '\u2070': '^0',
    '\u207B': '-',
    '\u207A': '+',
    '\u00B9': '^1',
    '\u2080': '_0',
    '\u2081': '_1',
    '\u2082': '_2',
    '\u2083': '_3',
    '\u2084': '_4',
    '\u2085': '_5',
    '\u2086': '_6',
    '\u2087': '_7',
    '\u2088': '_8',
    '\u2089': '_9',
    '\u2096': '_k',
    '\u2098': '_m',
    '\u2099': '_n',
    '\u209A': '_p',
    '\u209B': '_s',
    '\u209C': '_t',
    '\u00E9': 'e',
    '\u00A0': ' ',
    '\u0302': '^',
    '\u0304': '-',
    '\u20D7': ''
  };

  let out = input;
  for (const [k, v] of Object.entries(map)) {
    out = out.split(k).join(v);
  }
  // Remove any remaining non-ASCII characters unsupported by built-in Helvetica
  return out.replace(/[^\x20-\x7E\n]/g, '');
}

interface LoadedImage {
  dataUrl: string;
  format: 'PNG' | 'JPEG';
  width: number;
  height: number;
}

async function loadImageAsDataUrl(url: string): Promise<LoadedImage | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('FileReader failed'));
      reader.readAsDataURL(blob);
    });

    const dims = await new Promise<{ width: number; height: number }>((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth || 1, height: img.naturalHeight || 1 });
      img.onerror = () => resolve({ width: 1, height: 1 });
      img.src = dataUrl;
    });

    const isJpeg = blob.type.includes('jpeg') || blob.type.includes('jpg') || url.toLowerCase().endsWith('.jpg');
    return {
      dataUrl,
      format: isJpeg ? 'JPEG' : 'PNG',
      width: dims.width,
      height: dims.height
    };
  } catch {
    return null;
  }
}

export async function downloadBrandedTestPdf(config: BrandedTestPdfConfig): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentW = pageW - margin * 2;
  const topY = 20;
  const bottomLimit = pageH - 16;

  // Load app logo + any unique question diagrams in parallel
  const logoImg = await loadImageAsDataUrl(LOGO_URL);
  const diagramUrls = Array.from(
    new Set(config.questions.map((q) => q.diagramUrl).filter((u): u is string => Boolean(u)))
  );
  const diagramMap = new Map<string, LoadedImage>();
  await Promise.all(
    diagramUrls.map(async (url) => {
      const loaded = await loadImageAsDataUrl(url);
      if (loaded) diagramMap.set(url, loaded);
    })
  );

  // Page 1 Hero Brand Banner
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageW, 38, 'F');
  doc.setFillColor(...GOLD);
  doc.rect(0, 38, pageW, 1.4, 'F');

  const logoSize = 22;
  const logoX = margin;
  const logoY = 8;
  if (logoImg) {
    doc.addImage(logoImg.dataUrl, logoImg.format, logoX, logoY, logoSize, logoSize);
  } else {
    doc.setDrawColor(...GOLD);
    doc.setLineWidth(0.7);
    doc.roundedRect(logoX, logoY, logoSize, logoSize, 3, 3, 'S');
  }

  const brandTextX = logoX + logoSize + 6;
  doc.setTextColor(...GOLD);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.text(BRAND_NAME, brandTextX, 17);

  doc.setTextColor(...GOLD_SOFT);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(FOUNDER_LINE, brandTextX, 23.5);

  doc.setTextColor(212, 224, 255);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('NEET & JEE Physics Practice Paper', brandTextX, 29.5);

  // Right-side badge on hero banner
  doc.setFillColor(...NAVY_MID);
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.4);
  doc.roundedRect(pageW - margin - 42, 11, 42, 16, 2.5, 2.5, 'FD');
  doc.setTextColor(...GOLD);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('OFFICIAL TEST PDF', pageW - margin - 21, 17.5, { align: 'center' });
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text(`${config.questions.length} Qs  |  ${config.maxMarks} Marks`, pageW - margin - 21, 22.8, {
    align: 'center'
  });

  // Test title & metadata block
  let y = 48;
  doc.setTextColor(...NAVY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.text(sanitizeForPdf(config.title), pageW / 2, y, { align: 'center' });
  y += 6;

  doc.setTextColor(...MUTED);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(sanitizeForPdf(config.subtitle), pageW / 2, y, { align: 'center' });
  y += 6;

  // Meta summary strip
  const boxW = contentW / 4;
  const metaItems = [
    { label: 'Questions', value: String(config.questions.length) },
    { label: 'Maximum Marks', value: String(config.maxMarks) },
    { label: 'Duration', value: `${config.durationMinutes} min` },
    { label: 'Marking', value: sanitizeForPdf(config.markingScheme) }
  ];
  doc.setFillColor(...LIGHT_BG);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.rect(margin, y, contentW, 13, 'FD');
  metaItems.forEach((item, i) => {
    const bx = margin + i * boxW;
    if (i > 0) doc.line(bx, y, bx, y + 13);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(...MUTED);
    doc.text(item.label, bx + 3, y + 4.8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(item.value, bx + 3, y + 10);
  });
  y += 18;

  // Instructions
  if (config.instructions && config.instructions.length > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...NAVY);
    doc.text('Instructions:', margin, y);
    y += 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...SLATE);
    config.instructions.forEach((line) => {
      const wrapped = doc.splitTextToSize(`- ${sanitizeForPdf(line)}`, contentW);
      doc.text(wrapped, margin + 1, y);
      y += wrapped.length * 3.8;
    });
    y += 3;
  }

  const ensureSpace = (needed: number) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = topY;
    }
  };

  let lastSection: string | undefined;

  // Render Questions
  for (const q of config.questions) {
    if (q.section && q.section !== lastSection) {
      lastSection = q.section;
      ensureSpace(16);
      doc.setFillColor(...NAVY);
      doc.roundedRect(margin, y, contentW, 7.5, 1.5, 1.5, 'F');
      doc.setTextColor(...GOLD);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      const secHeading =
        q.section === 'A'
          ? 'SECTION A - MULTIPLE CHOICE QUESTIONS'
          : 'SECTION B - NUMERICAL VALUE QUESTIONS';
      doc.text(secHeading, margin + 3.5, y + 5.1);
      y += 11.5;
    }

    const qText = sanitizeForPdf(q.question);
    const wrappedQ = doc.splitTextToSize(`Q${q.index}. ${qText}`, contentW);
    const topicH = q.topic ? 4.2 : 0;
    const qH = wrappedQ.length * 4.5;

    let imgDrawW = 0;
    let imgDrawH = 0;
    const img = q.diagramUrl ? diagramMap.get(q.diagramUrl) : undefined;
    if (img) {
      const maxW = 92;
      const maxH = 44;
      const ratio = img.width / img.height;
      imgDrawW = maxW;
      imgDrawH = maxW / ratio;
      if (imgDrawH > maxH) {
        imgDrawH = maxH;
        imgDrawW = maxH * ratio;
      }
    }

    const optionsH = q.options && q.options.length > 0 ? 14 : 8;
    ensureSpace(topicH + qH + (img ? imgDrawH + 4 : 0) + optionsH + 6);

    if (q.topic) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...MUTED);
      doc.text(sanitizeForPdf(q.topic), margin, y);
      y += 4.2;
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(wrappedQ, margin, y);
    y += qH + 1.5;

    if (img) {
      doc.setDrawColor(...BORDER);
      doc.setLineWidth(0.25);
      const frameX = margin + 4;
      doc.rect(frameX, y, imgDrawW + 4, imgDrawH + 4, 'S');
      doc.addImage(img.dataUrl, img.format, frameX + 2, y + 2, imgDrawW, imgDrawH);
      y += imgDrawH + 7;
    }

    if (q.options && q.options.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...SLATE);
      const colW = contentW / 2 - 2;
      const opts = q.options.map((opt, idx) => `(${String.fromCharCode(65 + idx)}) ${sanitizeForPdf(opt)}`);
      const canTwoCol = opts.every((o) => doc.getTextWidth(o) < colW - 2);
      if (canTwoCol && opts.length === 4) {
        doc.text(opts[0], margin + 2, y);
        doc.text(opts[1], margin + contentW / 2, y);
        y += 4.6;
        doc.text(opts[2], margin + 2, y);
        doc.text(opts[3], margin + contentW / 2, y);
        y += 5.5;
      } else {
        opts.forEach((o) => {
          const lines = doc.splitTextToSize(o, contentW - 4);
          ensureSpace(lines.length * 4.2);
          doc.text(lines, margin + 2, y);
          y += lines.length * 4.2;
        });
        y += 1.5;
      }
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(...SLATE);
      const unitHint = q.unitLabel ? ` (${sanitizeForPdf(q.unitLabel)})` : '';
      doc.text(`Answer${unitHint}: ________________________`, margin + 2, y + 1);
      y += 6.5;
    }

    // Subtle divider between questions
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.line(margin, y, pageW - margin, y);
    y += 4.5;
  }

  // Separate final Answer Key & Solutions page
  doc.addPage();
  y = topY + 2;

  doc.setFillColor(...NAVY);
  doc.roundedRect(margin, y, contentW, 13, 2, 2, 'F');
  doc.setTextColor(...GOLD);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('ANSWER KEY & SOLUTIONS', pageW / 2, y + 6.2, { align: 'center' });
  doc.setTextColor(212, 224, 255);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.text(`${BRAND_NAME}  |  ${FOUNDER_LINE}`, pageW / 2, y + 10.6, { align: 'center' });
  y += 18;

  // Compact Answer Key grid (5 columns)
  const cols = 5;
  const cellW = contentW / cols;
  const cellH = 7;
  config.questions.forEach((q, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    if (col === 0 && row > 0) {
      if (y + cellH * 2 > bottomLimit) {
        doc.addPage();
        y = topY;
      } else {
        y += cellH;
      }
    }
    const cx = margin + col * cellW;

    doc.setFillColor(...(row % 2 === 0 ? LIGHT_BG : ([255, 255, 255] as [number, number, number])));
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.2);
    doc.rect(cx, y, cellW, cellH, 'FD');

    const ansText =
      q.options && q.correctIndex !== undefined
        ? String.fromCharCode(65 + q.correctIndex)
        : q.correctNumeric !== undefined
          ? String(q.correctNumeric)
          : '-';

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...NAVY);
    doc.text(`Q${q.index}:`, cx + 2.5, y + 4.7);
    doc.setTextColor(21, 128, 61);
    doc.text(sanitizeForPdf(ansText), cx + 11.5, y + 4.7);
  });
  y += cellH + 8;

  // Solutions list
  const hasSolutions = config.questions.some((q) => q.solution && q.solution.trim().length > 0);
  if (hasSolutions) {
    ensureSpace(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...NAVY);
    doc.text('Brief Solutions', margin, y);
    y += 5;

    for (const q of config.questions) {
      if (!q.solution) continue;
      const ansText =
        q.options && q.correctIndex !== undefined
          ? String.fromCharCode(65 + q.correctIndex)
          : q.correctNumeric !== undefined
            ? String(q.correctNumeric)
            : '-';
      const solLine = `Q${q.index} (${ansText}): ${sanitizeForPdf(q.solution)}`;
      const wrapped = doc.splitTextToSize(solLine, contentW);
      ensureSpace(wrapped.length * 4 + 2);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...SLATE);
      doc.text(wrapped, margin, y);
      y += wrapped.length * 3.8 + 1.8;
    }
  }

  // Stamp running header (on pages 2+) & branded footer (on ALL pages)
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);

    if (p > 1) {
      doc.setFillColor(...NAVY);
      doc.rect(0, 0, pageW, 12, 'F');
      doc.setFillColor(...GOLD);
      doc.rect(0, 12, pageW, 0.7, 'F');

      if (logoImg) {
        doc.addImage(logoImg.dataUrl, logoImg.format, margin, 1.8, 8.4, 8.4);
      }
      doc.setTextColor(...GOLD);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.text(`${BRAND_NAME}  |  ${FOUNDER_LINE}`, margin + 11, 7.2);

      doc.setTextColor(212, 224, 255);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.text(sanitizeForPdf(config.title), pageW - margin, 7.2, { align: 'right' });
    }

    // Footer on every page
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.25);
    doc.line(margin, pageH - 11.5, pageW - margin, pageH - 11.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...NAVY);
    doc.text(`${BRAND_NAME}  ${FOUNDER_LINE}`, margin, pageH - 6.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...MUTED);
    doc.text(`Page ${p} of ${totalPages}`, pageW - margin, pageH - 6.8, { align: 'right' });
  }

  doc.save(config.filename);
}
