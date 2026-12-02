const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, LevelFormat,
} = require('docx');

const C = {
  indigo: "4F46E5", indigoLight: "EEF2FF", cyan: "06B6D4",
  dark: "1E1B4B", gray: "6B7280", white: "FFFFFF",
  light: "F8FAFC", green: "065F46", greenBg: "D1FAE5",
  red: "991B1B", redBg: "FEE2E2", amber: "92400E", amberBg: "FEF3C7",
};

const nb = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const tb = { style: BorderStyle.SINGLE, size: 1, color: "E5E7EB" };
const hb = { style: BorderStyle.SINGLE, size: 2, color: "4F46E5" };
const noBorders = { top: nb, bottom: nb, left: nb, right: nb };
const thinBorders = { top: tb, bottom: tb, left: tb, right: tb };
const headBorders = { top: hb, bottom: hb, left: hb, right: hb };

const sp = (b, a) => ({ spacing: { before: b || 0, after: a || 0 } });

function cell(text, o = {}) {
  return new TableCell({
    borders: o.borders || thinBorders,
    width: o.w ? { size: o.w, type: WidthType.DXA } : undefined,
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR } : undefined,
    verticalAlign: o.va || VerticalAlign.CENTER,
    margins: { top: 90, bottom: 90, left: 130, right: 130 },
    columnSpan: o.span,
    children: [new Paragraph({
      alignment: o.align || AlignmentType.LEFT,
      children: [new TextRun({ text: String(text), bold: o.bold || false, color: o.color || C.dark, size: o.size || 20, font: "Arial" })]
    })]
  });
}

function pageBreak() {
  return new Paragraph({ children: [new PageBreak()], ...sp(0, 0) });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    shading: { fill: C.indigo, type: ShadingType.CLEAR },
    ...sp(0, 200),
    children: [new TextRun({ text, font: "Arial", bold: true, size: 34, color: C.white })]
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: C.indigoLight } },
    ...sp(240, 100),
    children: [new TextRun({ text, font: "Arial", bold: true, size: 26, color: C.indigo })]
  });
}

function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    ...sp(180, 80),
    children: [new TextRun({ text, font: "Arial", bold: true, size: 23, color: C.dark })]
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.JUSTIFIED,
    ...sp(70, 70),
    children: [new TextRun({ text, font: "Arial", size: 21, color: C.dark, bold: opts.bold, italics: opts.italic })]
  });
}

function bullet(text, bold) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    ...sp(50, 50),
    children: bold
      ? [new TextRun({ text: bold + " ", font: "Arial", size: 21, color: C.dark, bold: true }),
         new TextRun({ text, font: "Arial", size: 21, color: C.dark })]
      : [new TextRun({ text, font: "Arial", size: 21, color: C.dark })]
  });
}

function blank(n = 1) {
  return Array.from({ length: n }, () => new Paragraph({ children: [new TextRun({ text: "" })], ...sp(0, 0) }));
}

function headerRow(cols, widths) {
  return new TableRow({
    children: cols.map((c, i) => cell(c, { w: widths[i], fill: C.indigo, color: C.white, bold: true, borders: headBorders }))
  });
}

function dataRow(cols, widths, shade) {
  return new TableRow({
    children: cols.map((c, i) => {
      const o = typeof c === 'object' ? c : { text: c };
      return cell(o.text !== undefined ? o.text : c, {
        w: widths[i],
        fill: o.fill || (shade ? C.light : C.white),
        color: o.color || C.dark,
        bold: o.bold,
        borders: thinBorders,
        align: o.align,
      });
    })
  });
}

function table(headers, widths, rows) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: widths,
    rows: [
      headerRow(headers, widths),
      ...rows.map((r, i) => dataRow(r, widths, i % 2 === 0))
    ]
  });
}

module.exports = { C, thinBorders, headBorders, noBorders, sp, cell, pageBreak, h1, h2, h3, p, bullet, blank, table, headerRow, dataRow,
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, LevelFormat };
