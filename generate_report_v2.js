const {
  Document, Packer, Header, Footer, Paragraph, TextRun, PageNumber,
  AlignmentType, BorderStyle, ShadingType, WidthType, LevelFormat,
} = require('./report_helpers');
const fs = require('fs');

const { kapakveSayfalar, yoneticiOzeti, projeVePazar } = require('./report_sections_1');
const { planlama, sistemAnalizi } = require('./report_sections_2');
const { tasarim, gerceklestirim, testVeDogrulama, bakim } = require('./report_sections_3');
const { ekonomikFizibilite, swotVeRisk, sonucVeKaynakca } = require('./report_sections_4');

const C = { indigo: "4F46E5", indigoLight: "EEF2FF", gray: "6B7280", white: "FFFFFF" };
const sp = (b, a) => ({ spacing: { before: b || 0, after: a || 0 } });

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 560, hanging: 280 } } } }]
      },
      {
        reference: "numbers",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 560, hanging: 280 } } } }]
      }
    ]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 21 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 34, bold: true, font: "Arial", color: C.white },
        paragraph: { spacing: { before: 0, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: C.indigo },
        paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 23, bold: true, font: "Arial", color: "1E1B4B" },
        paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 2 } },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1100, right: 1100, bottom: 1100, left: 1440 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: C.indigo } },
          ...sp(0, 100),
          children: [
            new TextRun({ text: "SkillUp — Fizibilite Raporu  |  ", font: "Arial", size: 18, color: C.gray }),
            new TextRun({ text: "Nazife Fidanol  |  Yazılım Mühendisliği", font: "Arial", size: 18, bold: true, color: C.indigo }),
          ]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 2, color: C.indigoLight } },
          ...sp(80, 0),
          children: [
            new TextRun({ text: "Sayfa ", font: "Arial", size: 18, color: C.gray }),
            new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: C.gray }),
            new TextRun({ text: " / ", font: "Arial", size: 18, color: C.gray }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], font: "Arial", size: 18, color: C.gray }),
          ]
        })]
      })
    },
    children: [
      ...kapakveSayfalar(),
      ...yoneticiOzeti(),
      ...projeVePazar(),
      ...planlama(),
      ...sistemAnalizi(),
      ...tasarim(),
      ...gerceklestirim(),
      ...testVeDogrulama(),
      ...bakim(),
      ...ekonomikFizibilite(),
      ...swotVeRisk(),
      ...sonucVeKaynakca(),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("SkillUp_Fizibilite_Raporu_NazifeFidanol_v2.docx", buffer);
  console.log("✓ Rapor oluşturuldu: SkillUp_Fizibilite_Raporu_NazifeFidanol_v2.docx");
}).catch(err => {
  console.error("Hata:", err.message);
});
