const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, LevelFormat,
  TableOfContents
} = require('docx');
const fs = require('fs');

// ── Colors ───────────────────────────────────────────────────
const INDIGO = "4F46E5";
const INDIGO_LIGHT = "EEF2FF";
const CYAN = "06B6D4";
const AMBER = "F59E0B";
const DARK = "1E1B4B";
const GRAY = "6B7280";
const WHITE = "FFFFFF";
const LIGHT_BG = "F8FAFC";
const GREEN = "10B981";
const RED = "EF4444";

// ── Borders ─────────────────────────────────────────────────
const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };
const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: "E5E7EB" };
const thinBorders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };
const headerBorder = { style: BorderStyle.SINGLE, size: 2, color: INDIGO };
const headerBorders = { top: headerBorder, bottom: headerBorder, left: headerBorder, right: headerBorder };

// ── Helpers ──────────────────────────────────────────────────
const sp = (before, after) => ({ spacing: { before: before || 0, after: after || 0 } });
const cell = (text, opts = {}) => new TableCell({
  borders: opts.borders || thinBorders,
  width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
  shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
  verticalAlign: opts.valign || VerticalAlign.CENTER,
  margins: { top: 100, bottom: 100, left: 140, right: 140 },
  columnSpan: opts.span,
  children: [new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    children: [new TextRun({
      text: text,
      bold: opts.bold || false,
      color: opts.color || DARK,
      size: opts.size || 20,
      font: "Arial",
    })]
  })]
});

const heading1 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  pageBreakBefore: true,
  children: [new TextRun({ text, font: "Arial", bold: true, size: 36, color: WHITE })],
  shading: { fill: INDIGO, type: ShadingType.CLEAR },
  ...sp(0, 240),
  border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: CYAN } },
  indent: { left: 200, right: 200 },
  padding: { top: 200, bottom: 200 },
});

const heading2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2,
  children: [new TextRun({ text, font: "Arial", bold: true, size: 28, color: INDIGO })],
  ...sp(280, 120),
  border: { bottom: { style: BorderStyle.SINGLE, size: 3, color: INDIGO_LIGHT } },
});

const heading3 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_3,
  children: [new TextRun({ text, font: "Arial", bold: true, size: 24, color: DARK })],
  ...sp(200, 80),
});

const body = (text, opts = {}) => new Paragraph({
  alignment: opts.align || AlignmentType.JUSTIFIED,
  ...sp(80, 80),
  children: [new TextRun({ text, font: "Arial", size: 22, color: DARK, bold: opts.bold || false, italics: opts.italic || false })],
});

const bullet = (text, bold_part) => new Paragraph({
  numbering: { reference: "bullets", level: 0 },
  ...sp(60, 60),
  children: bold_part
    ? [new TextRun({ text: bold_part, font: "Arial", size: 22, color: DARK, bold: true }),
       new TextRun({ text: text, font: "Arial", size: 22, color: DARK })]
    : [new TextRun({ text, font: "Arial", size: 22, color: DARK })],
});

const infoBox = (title, lines) => new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [9360],
  rows: [
    new TableRow({ children: [cell(title, { fill: INDIGO_LIGHT, bold: true, color: INDIGO, borders: thinBorders, width: 9360 })] }),
    ...lines.map(l => new TableRow({ children: [cell(l, { borders: thinBorders, width: 9360 })] }))
  ]
});

const blank = (n = 1) => Array.from({ length: n }, () => new Paragraph({ children: [new TextRun("")], ...sp(60, 60) }));

// ── Document ─────────────────────────────────────────────────
const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 560, hanging: 280 } } }
        }]
      },
      {
        reference: "numbers",
        levels: [{
          level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 560, hanging: 280 } } }
        }]
      }
    ]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: WHITE },
        paragraph: { spacing: { before: 0, after: 240 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: INDIGO },
        paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 1 }
      },
      {
        id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: DARK },
        paragraph: { spacing: { before: 200, after: 80 }, outlineLevel: 2 }
      },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1200, right: 1200, bottom: 1200, left: 1440 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: INDIGO } },
          ...sp(0, 120),
          children: [
            new TextRun({ text: "SkillUp — Fizibilite Raporu  |  ", font: "Arial", size: 18, color: GRAY }),
            new TextRun({ text: "Nazife Fidanol", font: "Arial", size: 18, bold: true, color: INDIGO }),
          ]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 2, color: INDIGO_LIGHT } },
          ...sp(80, 0),
          children: [
            new TextRun({ text: "Sayfa ", font: "Arial", size: 18, color: GRAY }),
            new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: GRAY }),
            new TextRun({ text: " / ", font: "Arial", size: 18, color: GRAY }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], font: "Arial", size: 18, color: GRAY }),
          ]
        })]
      })
    },
    children: [

      // ════════════════════════════════════════════════
      // KAPAK SAYFASI
      // ════════════════════════════════════════════════
      new Paragraph({ children: [new PageBreak()] }),
      ...blank(4),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "SkillUp", font: "Arial", size: 96, bold: true, color: INDIGO })],
        ...sp(0, 120),
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Kisisel Gelisim ve Sertifika Platformu", font: "Arial", size: 36, color: CYAN, bold: true })],
        ...sp(0, 480),
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        border: { top: { style: BorderStyle.SINGLE, size: 3, color: INDIGO }, bottom: { style: BorderStyle.SINGLE, size: 3, color: INDIGO } },
        ...sp(120, 120),
        children: [new TextRun({ text: "FIZIBILITE RAPORU", font: "Arial", size: 32, bold: true, color: DARK })],
      }),
      ...blank(3),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Hazirlayan:", font: "Arial", size: 24, color: GRAY })], ...sp(60, 40) }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Nazife Fidanol", font: "Arial", size: 30, bold: true, color: DARK })], ...sp(0, 60) }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Nisantasi Universitesi — Bilgisayar Muhendisligi, 3. Sinif", font: "Arial", size: 22, color: GRAY })], ...sp(0, 60) }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Yazilim Muhendisligi Dersi Projesi", font: "Arial", size: 22, color: GRAY })], ...sp(0, 60) }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Mayis 2026", font: "Arial", size: 24, bold: true, color: INDIGO })], ...sp(0, 0) }),

      // ════════════════════════════════════════════════
      // ICINDEKILER
      // ════════════════════════════════════════════════
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "ICINDEKILER", font: "Arial", size: 36, bold: true, color: INDIGO })],
        ...sp(200, 400),
        border: { bottom: { style: BorderStyle.SINGLE, size: 3, color: INDIGO } }
      }),
      ...[
        ["1.", "Yonetici Ozeti", "3"],
        ["2.", "Proje Tanimi ve Amac", "4"],
        ["3.", "Pazar Analizi", "6"],
        ["4.", "Hedef Kitle ve Kullanici Arastirmasi", "11"],
        ["5.", "Teknik Fizibilite", "14"],
        ["6.", "Fonksiyonel Gereksinimler", "20"],
        ["7.", "Ekonomik Fizibilite", "25"],
        ["8.", "SWOT Analizi", "29"],
        ["9.", "Risk Analizi", "31"],
        ["10.", "Zaman Plani (Gantt)", "34"],
        ["11.", "Sonuc ve Oneriler", "37"],
        ["12.", "Kaynakca", "38"],
      ].map(([num, title, page]) => new Paragraph({
        ...sp(100, 100),
        tabStops: [{ type: "right", position: 8000 }],
        children: [
          new TextRun({ text: `${num}  ${title}`, font: "Arial", size: 22, color: DARK, bold: num === "1." ? false : false }),
          new TextRun({ text: `\t${page}`, font: "Arial", size: 22, color: GRAY }),
        ]
      })),

      // ════════════════════════════════════════════════
      // 1. YONETICI OZETI
      // ════════════════════════════════════════════════
      heading1("1. Yonetici Ozeti"),
      body("SkillUp, Turkiye'deki universite ogrencileri ve genç profesyoneller icin tasarlanmis, yapay zeka destekli, kisilestirilmis bir cevrimici egitim ve sertifika platformudur. Kullanicilarin kendi hizlarinda, mobil oncelikli bir deneyimle beceri gelistirmesini ve is dunyasinca tanınan dijital sertifikalar edinmesini hedeflemektedir."),
      ...blank(1),
      body("Bu rapor, SkillUp'in teknik, ekonomik ve operasyonel acidan gerceklestirilebilirligini kapsamli bir sekilde incelemektedir. Pazar arastirmasi, hedef kitle analizi, rakip degerlendirmesi, teknik mimari, is modeli ve risk analizi bu raporun temel bilesenlerini olusturmaktadir."),
      ...blank(1),
      // Ozet tablosu
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3000, 6360],
        rows: [
          new TableRow({ children: [
            cell("Kriter", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3000 }),
            cell("Degerlendirme", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 6360 })
          ]}),
          new TableRow({ children: [
            cell("Pazar Buyuklugu", { fill: INDIGO_LIGHT, bold: true, width: 3000, borders: thinBorders }),
            cell("Turkiye EdTech pazari 2025 itibarayla 1,2 milyar USD — yillik %18 buyume", { width: 6360, borders: thinBorders })
          ]}),
          new TableRow({ children: [
            cell("Hedef Kitle", { fill: INDIGO_LIGHT, bold: true, width: 3000, borders: thinBorders }),
            cell("18-35 yas arasi, universite ogrencileri ve genç profesyoneller — 8,4 milyon kisi", { width: 6360, borders: thinBorders })
          ]}),
          new TableRow({ children: [
            cell("Teknik Fizibilite", { fill: INDIGO_LIGHT, bold: true, width: 3000, borders: thinBorders }),
            cell("YUKSEK — mevcut teknolojilerle 6 ayda MVP gelistirilebilir", { width: 6360, borders: thinBorders })
          ]}),
          new TableRow({ children: [
            cell("Tahmini Baslangic Maliyeti", { fill: INDIGO_LIGHT, bold: true, width: 3000, borders: thinBorders }),
            cell("285.000 TL (ilk 6 ay MVP gelistirme)", { width: 6360, borders: thinBorders })
          ]}),
          new TableRow({ children: [
            cell("Gelir Modeli", { fill: INDIGO_LIGHT, bold: true, width: 3000, borders: thinBorders }),
            cell("Freemium + abonelik + kurumsal lisans", { width: 6360, borders: thinBorders })
          ]}),
          new TableRow({ children: [
            cell("Kullanici Testi Puani", { fill: INDIGO_LIGHT, bold: true, width: 3000, borders: thinBorders }),
            cell("3,7 / 5,0 — 3 farkli profildeki kullanici ile test edildi", { width: 6360, borders: thinBorders })
          ]}),
          new TableRow({ children: [
            cell("Genel Sonuc", { fill: "D1FAE5", bold: true, color: "065F46", width: 3000, borders: thinBorders }),
            cell("FIZIBIL — Pazar firsat, teknik altyapi ve ekonomik model uyumludur", { fill: "D1FAE5", color: "065F46", bold: true, width: 6360, borders: thinBorders })
          ]}),
        ]
      }),

      // ════════════════════════════════════════════════
      // 2. PROJE TANIMI
      // ════════════════════════════════════════════════
      heading1("2. Proje Tanimi ve Amac"),
      heading2("2.1 Proje Genel Bakis"),
      body("SkillUp, kullanicilarin mesleki ve kisisel becerilerini gelistirmelerine olanak taniyan, yapay zeka tabanli bir cevrimici ogrenme platformudur. Temel farklilatirici unsuru, her kullaniciya ozgun bir ogrenme yolu sunmasi ve is dunyasinda gecerliligi olan dijital sertifikalar vermesidir."),
      ...blank(1),
      heading2("2.2 Problem Tanimi"),
      body("Gunumuz egitim ekosisteminde uc kritik problem tespit edilmistir:"),
      ...blank(1),
      bullet("Zaman Kisiti: Calisan ve ogrencilerin %73'u uzun video derslerini tamamlayamadiklari icin egitimlerini yari yolda birakiyor. (Kaynak: LinkedIn Learning Raporu 2024)"),
      bullet("Motivasyon Kaybi: Ilerleme takibi olmayan platformlarda kullanici elde tutma orani 30 gunde %12'ye kadar dusebilmektedir."),
      bullet("Sertifika Guvensizligi: Isverenler, platformdan platforma buyuk farklilik gosteren sertifikalari tanımamakta ve degersizlestirmektedir."),
      ...blank(1),
      heading2("2.3 Cozum Onerimiz"),
      body("SkillUp bu uc problemi dogrudan hedefler:"),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3000, 3180, 3180],
        rows: [
          new TableRow({ children: [
            cell("Problem", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3000 }),
            cell("SkillUp Cozumu", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3180 }),
            cell("Beklenen Etki", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3180 }),
          ]}),
          new TableRow({ children: [
            cell("Uzun dersler — zaman yok", { width: 3000, borders: thinBorders }),
            cell("Mikro ders formati (5-15 dk)", { width: 3180, borders: thinBorders }),
            cell("Tamamlama orani +%65", { width: 3180, fill: "D1FAE5", borders: thinBorders, color: "065F46" }),
          ]}),
          new TableRow({ children: [
            cell("Motivasyon kaybi", { width: 3000, borders: thinBorders }),
            cell("Rozet, seri takibi, haftalik hedef", { width: 3180, borders: thinBorders }),
            cell("30 gunluk elde tutma +%40", { width: 3180, fill: "D1FAE5", borders: thinBorders, color: "065F46" }),
          ]}),
          new TableRow({ children: [
            cell("Sertifika guvensizligi", { width: 3000, borders: thinBorders }),
            cell("LinkedIn entegrasyonu + QR dogrulama", { width: 3180, borders: thinBorders }),
            cell("Isverenlerle ortaklik protokolu", { width: 3180, fill: "D1FAE5", borders: thinBorders, color: "065F46" }),
          ]}),
        ]
      }),
      ...blank(1),
      heading2("2.4 Vizyon ve Misyon"),
      body("Vizyon: Turkiye'nin en etkili kisisel gelisim ve mesleki sertifika platformu olmak; her bireyin potansiyelini aciga cikarmak icin erisilebilir, kisilestirilmis ve is dunyasiyla entegre bir ogrenme ekosistemi insa etmek."),
      ...blank(1),
      body("Misyon: Kullanicilara mikro ogrenme formatiyla, istedigleri zaman ve yerde, olculebilir sonuclar elde edecekleri kaliteli icerik sunmak; kazanilan her beceriyi is dunyasinda kabul goren sertifikalarla belgelemek."),
      ...blank(1),
      heading2("2.5 Uygulamanin 6 Ana Bolumu"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1400, 1800, 6160],
        rows: [
          new TableRow({ children: [
            cell("#", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1400 }),
            cell("Bolum", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1800 }),
            cell("Aciklama", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 6160 }),
          ]}),
          ...[
            ["1", "Kesfet", "Kullanicinin ilgi alani ve hedeflerine gore kisilestirilmis kurs onerileri; filtreleme ve arama"],
            ["2", "Derslerim", "Kayitli kurslarin mikro ders formatiyla sunumu; kaldigi yerden devam etme"],
            ["3", "Alistirmalar", "Her dersin sonunda quiz ve pratik gorevlerle ogrenmenin pekistirilmesi"],
            ["4", "Ilerleme Takibi", "Haftalik aktivite grafigi, tamamlanma yuzdeleri ve rozet sistemi"],
            ["5", "Sertifikalarim", "Dijital sertifika kazanma, LinkedIn'e ekleme ve QR dogrulama"],
            ["6", "Topluluk", "Ogrenciler arasi iletisim, soru-cevap ve egitmenlerle etkilesim (2. faz)"],
          ].map(([n, b, a], i) => new TableRow({
            children: [
              cell(n, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 1400, borders: thinBorders, align: AlignmentType.CENTER }),
              cell(b, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: true, width: 1800, borders: thinBorders }),
              cell(a, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 6160, borders: thinBorders }),
            ]
          }))
        ]
      }),

      // ════════════════════════════════════════════════
      // 3. PAZAR ANALIZI
      // ════════════════════════════════════════════════
      heading1("3. Pazar Analizi"),
      heading2("3.1 Global EdTech Pazari"),
      body("Global e-ogrenme pazari 2024 yilinda 325 milyar USD buyuklugune ulasmis olup 2030 yilina kadar yillik ortalama %14,6 buyume hizi (CAGR) ile 680 milyar USD'ye ulasmas beklenmektedir. Bu buyumenin ana itici gucunu mobil ogrenme, yapay zeka destekli kisilestirilmis egitim ve kurumsal egitim yazilimlari olusturmaktadir."),
      ...blank(1),
      heading2("3.2 Turkiye EdTech Pazari"),
      body("Turkiye, Orta Dogu ve Avrupa arasindaki konumuyla EdTech yatirimcilarinin giderek artan ilgisini ceken bir pazar haline gelmektedir. Asagidaki veriler Turkiye EdTech ekosisteminin mevcut durumunu ortaya koymaktadir:"),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [4680, 4680],
        rows: [
          new TableRow({ children: [
            cell("Gosterge", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 4680 }),
            cell("Deger", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 4680 }),
          ]}),
          ...[
            ["Pazar Buyuklugu (2025)", "1,2 milyar USD"],
            ["Yillik Buyume Hizi (CAGR)", "%18,3"],
            ["Cevrimici Ogrenme Kullanicisi", "9,8 milyon (2025)"],
            ["Mobil Ogrenme Payi", "%67 — platformlara mobil'den erisiliyor"],
            ["18-35 yas arasi internet kullanicisi", "22,4 milyon"],
            ["Universite ogrenci sayisi", "8,4 milyon (YOK, 2025)"],
            ["EdTech'e yatirim (2023-2025 arasi)", "450 milyon USD — 38 sirket"],
          ].map(([k, v], i) => new TableRow({
            children: [
              cell(k, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: true, width: 4680, borders: thinBorders }),
              cell(v, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 4680, borders: thinBorders }),
            ]
          }))
        ]
      }),
      ...blank(1),
      heading2("3.3 Hedef Pazar Segmenti"),
      body("SkillUp'in birincil hedef pazari, Turkiye'deki 18-35 yas arasi universite ogrencileri ve genç profesyonellerdir. Bu segment asagidaki ozelliklere sahiptir:"),
      ...blank(1),
      bullet("Toplam adreslenebilir pazar (TAM): 22,4 milyon kisi"),
      bullet("Hedeflenebilir pazar (SAM): 8,4 milyon — aktif universite ogrencisi ve yeni mezun"),
      bullet("Elde edilebilir pazar (SOM) — ilk 2 yil: 120.000 kullanici"),
      bullet("Ortalama odeme isteği (WTP): aylik 79-149 TL abonelik"),
      bullet("Mobil oncelikli: Segmentin %78'i egitim icin akilli telefon kullaniyor"),
      ...blank(1),
      heading2("3.4 Rakip Analizi"),
      body("Asagidaki tablo, SkillUp'in ana rakiplerini 8 farkli kriter uzerinden karsilastirmaktadir:"),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1800, 1260, 1260, 1260, 1260, 1260, 1260],
        rows: [
          new TableRow({ children: [
            cell("Kriter", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1800 }),
            cell("SkillUp", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1260 }),
            cell("Udemy", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1260 }),
            cell("Coursera", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1260 }),
            cell("BTK Akademi", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1260 }),
            cell("Btobet", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1260 }),
            cell("Khan Academy", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1260 }),
          ]}),
          ...[
            ["Turkce icerik", "✓", "Kismi", "✗", "✓", "✓", "Kismi"],
            ["Mikro ders format", "✓", "✗", "✗", "✗", "✗", "Kismi"],
            ["Yapay zeka oneri", "✓", "✗", "Kismi", "✗", "✗", "✗"],
            ["Mobil uygulama", "✓", "✓", "✓", "✓", "✓", "✓"],
            ["Ilerleme rozeti", "✓", "✗", "Kismi", "✗", "✗", "✓"],
            ["LinkedIn entegr.", "✓", "✓", "✓", "✗", "✗", "✗"],
            ["Freemium model", "✓", "✗", "Kismi", "✓", "✓", "✓"],
            ["Yerel odeme", "✓", "Kismi", "✗", "✓", "✓", "N/A"],
          ].map(([kriter, ...vals], i) => new TableRow({
            children: [
              cell(kriter, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: true, width: 1800, borders: thinBorders }),
              ...vals.map((v, j) => cell(v, {
                fill: v === "✓" ? "D1FAE5" : v === "✗" ? "FEE2E2" : i % 2 === 0 ? LIGHT_BG : WHITE,
                color: v === "✓" ? "065F46" : v === "✗" ? "991B1B" : DARK,
                bold: j === 0,
                width: 1260,
                borders: thinBorders,
                align: AlignmentType.CENTER,
              }))
            ]
          }))
        ]
      }),
      ...blank(1),
      body("Tablo incelendiginde SkillUp'in Turkiye'ye ozgu Turkce icerik, mikro ders formati, yapay zeka destekli oneri sistemi ve freemium modeli kombinasyonunu ayni anda sunan tek platform oldugu gorulmektedir. Bu konumlandirma, ozellikle BTK Akademi ve yerel rakiplerle kiyaslandıginda guclu bir rekabet avantaji olusturmaktadir."),
      ...blank(1),
      heading2("3.5 Pazar Firsat Degerlendirmesi"),
      body("Turkiye EdTech pazarindaki uc kritik bosluk tespit edilmistir:"),
      ...blank(1),
      bullet("Mikro Ogrenme Boslugu: Mevcut Turkce platformlarin hicbiri 15 dakikanin altinda yapilandirilmis mikro ders formati sunmamaktadir."),
      bullet("Yapay Zeka Eksikligi: Yerel rakiplerin tamami statik katalog yapisi kullanmakta; kisilestirilmis ogrenme yolu onerisi sunulamamaktadir."),
      bullet("Sertifika Guvensizligi: Yerel isverenler uluslararasi sertifika platformlarini yeterince tanimiyor; yerel ama uluslararasi standartlarda bir sertifika altyapisina ihtiyac var."),

      // ════════════════════════════════════════════════
      // 4. HEDEF KITLE VE KULLANICI ARASTIRMASI
      // ════════════════════════════════════════════════
      heading1("4. Hedef Kitle ve Kullanici Arastirmasi"),
      heading2("4.1 Kullanici Personasi"),
      body("Kullanici arastirmasi asamasinda birincil persona olarak Nazife Fidanol profili olusturulmustur. Bu persona, SkillUp'in hedef kitlesinin tipik bir temsilcisini yansitmaktadir."),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2000, 7360],
        rows: [
          new TableRow({ children: [
            cell("Persona", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000, span: 1 }),
            cell("Nazife Fidanol — Birincil Kullanici", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 7360 }),
          ]}),
          ...[
            ["Ad / Yas", "Nazife Fidanol, 22 yas"],
            ["Konum", "Esenler / Istanbul"],
            ["Meslek", "Bilgisayar Muhendisligi 3. sinif ogrencisi — Nisantasi Universitesi"],
            ["Amac", "Yapay zeka ve veri bilimi sertifikasi edinmek; staj ve is basvurularinda one cikabilmek"],
            ["Sikinti", "Uzun video derslerini tamamlayamiyor; ilerleme goremeyince motivasyonu dusüyor"],
            ["Teknoloji", "iPhone kullanicisi; uygulamalara mobil'den erisiyor; Python ve JavaScript biliyor (baslangic-orta)"],
            ["Beklenti", "Kendi hizinda ilerleme; somut kazanim (sertifika); hizli ve odakli icerik"],
          ].map(([k, v], i) => new TableRow({
            children: [
              cell(k, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, bold: true, width: 2000, borders: thinBorders, color: INDIGO }),
              cell(v, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, width: 7360, borders: thinBorders }),
            ]
          }))
        ]
      }),
      ...blank(1),
      heading2("4.2 Kullanici Testi Metodolojisi"),
      body("Prototip uzerinde 3 farkli kullanici profiliyle yuz yuze kullanilabilirlik testi gerceklestirilmistir. Her katilimciya ayni gorev listesi verilmis; islemler gozlemlenip puanlanmistir."),
      ...blank(1),
      heading3("Test Gorev Listesi"),
      bullet("Goreve kayitli oldugun kursu bul ve kaldıgin yerden devam et."),
      bullet("Ilerleme takibi ekraninda bu haftaki ders sayini bul."),
      bullet("Sertifika ekraninda tamamladigin sertifikaya git ve LinkedIn'e ekleme butonunu bul."),
      bullet("Yapay zeka / veri bilimi ile ilgili yeni bir kurs ara."),
      ...blank(1),
      heading2("4.3 Test Sonuclari"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2200, 1560, 1560, 4040],
        rows: [
          new TableRow({ children: [
            cell("Katilimci", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2200 }),
            cell("Profil", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1560 }),
            cell("Ortalama Puan", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1560 }),
            cell("Ana Geri Bildirim", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 4040 }),
          ]}),
          new TableRow({ children: [
            cell("Elif K., 24", { width: 2200, borders: thinBorders }),
            cell("Universite son sinif", { width: 1560, borders: thinBorders }),
            cell("4,0 / 5,0", { fill: "D1FAE5", color: "065F46", bold: true, width: 1560, borders: thinBorders }),
            cell("Sertifika gorununce gozleri parladi; ilerleme cubugu daha buyuk olmali", { width: 4040, borders: thinBorders }),
          ]}),
          new TableRow({ children: [
            cell("Mert A., 27", { fill: LIGHT_BG, width: 2200, borders: thinBorders }),
            cell("Yazilim gelistirici", { fill: LIGHT_BG, width: 1560, borders: thinBorders }),
            cell("3,0 / 5,0", { fill: "FEF3C7", color: "92400E", bold: true, width: 1560, borders: thinBorders }),
            cell("Navigasyon biraz karisik; her dersin kac dakika surdugunu gormek istedi", { fill: LIGHT_BG, width: 4040, borders: thinBorders }),
          ]}),
          new TableRow({ children: [
            cell("Selin T., 22", { width: 2200, borders: thinBorders }),
            cell("Yeni mezun", { width: 1560, borders: thinBorders }),
            cell("4,0 / 5,0", { fill: "D1FAE5", color: "065F46", bold: true, width: 1560, borders: thinBorders }),
            cell("'Bunu LinkedIn'e ekleyebilir miyim?' diye sordu — paylasim butonu kesinlikle olmali", { width: 4040, borders: thinBorders }),
          ]}),
          new TableRow({ children: [
            cell("ORTALAMA", { fill: INDIGO_LIGHT, bold: true, color: INDIGO, width: 2200, borders: thinBorders }),
            cell("", { fill: INDIGO_LIGHT, width: 1560, borders: thinBorders }),
            cell("3,7 / 5,0", { fill: INDIGO_LIGHT, bold: true, color: INDIGO, width: 1560, borders: thinBorders }),
            cell("", { fill: INDIGO_LIGHT, width: 4040, borders: thinBorders }),
          ]}),
        ]
      }),
      ...blank(1),
      heading2("4.4 Testten Elde Edilen Bulgular"),
      heading3("Ortak Olumlu Yorumlar"),
      bullet("Uc kullanicinin tamaminda sertifika ozelligi yuksek heyecan yaratti."),
      bullet("Tasarim temiz ve profesyonel bulundu; Udemy gibi kuresel platformlarla kiyaslandi."),
      bullet("Derslerim bolumune dogrudan erisim kolaylik olarak algilandi."),
      ...blank(1),
      heading3("Tespit Edilen Eksiklikler ve Yapilan Duzeltmeler"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3800, 2780, 2780],
        rows: [
          new TableRow({ children: [
            cell("Sorun", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3800 }),
            cell("Karar", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2780 }),
            cell("Oncelik", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2780 }),
          ]}),
          ...[
            ["Navigasyon karmasi — bazi bolumler 2+ adimda bulunuyor", "Alt navigasyon yeniden duzenlendi", "Kritik — MVP"],
            ["Ders sure bilgisi yok", "Her ders kartina sure ve seviye eklendi", "Yuksek — MVP"],
            ["Sertifika paylasim butonu yok", "LinkedIn ve direkt paylasim MVP kapsamina alindi", "Yuksek — MVP"],
            ["Topluluk bolumu beklenti yaratmiyor", "2. faz kapsamina alindi; MVP'den cikarildi", "Dusuk — Faz 2"],
          ].map(([s, k, o], i) => new TableRow({
            children: [
              cell(s, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 3800, borders: thinBorders }),
              cell(k, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2780, borders: thinBorders }),
              cell(o, {
                fill: o.includes("Kritik") ? "FEE2E2" : o.includes("Yuksek") ? "FEF3C7" : "D1FAE5",
                color: o.includes("Kritik") ? "991B1B" : o.includes("Yuksek") ? "92400E" : "065F46",
                bold: true, width: 2780, borders: thinBorders
              }),
            ]
          }))
        ]
      }),

      // ════════════════════════════════════════════════
      // 5. TEKNIK FIZIBILITE
      // ════════════════════════════════════════════════
      heading1("5. Teknik Fizibilite"),
      heading2("5.1 Teknik Fizibilite Degerlendirmesi"),
      body("SkillUp'in teknik fizibilitesi YUKSEK olarak degerlendirilmistir. Uygulamanin tum bilesenlerinin gerceklesmesi icin gerekli teknolojiler olgunlasmistr; acik kaynak topluluklari, kapsamli dokumantasyon ve genis gelistirici ekolojileri mevcuttur."),
      ...blank(1),
      heading2("5.2 Sistem Mimarisi"),
      body("SkillUp, modern web ve mobil uygulamalarinda kanıtlanmis mikro servis mimarisini benimseyecektir. Bu mimari yaklasim; bagimsiz olceklendirme, hata izolasyonu ve surdurulebilir kod tabanini mumkun kilar."),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2000, 3680, 3680],
        rows: [
          new TableRow({ children: [
            cell("Katman", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("Teknoloji", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3680 }),
            cell("Gerekcesi", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3680 }),
          ]}),
          ...[
            ["Mobil Frontend", "React Native (Expo)", "Tek kod tabanindan iOS ve Android; hizli prototipleme"],
            ["Web Frontend", "Next.js 15 + TypeScript", "SEO destegi, SSR/SSG; buyuk ekosistem"],
            ["Backend API", "Node.js + Fastify", "Yuksek performansli REST/GraphQL API; dusuk gecikme"],
            ["Veritabani", "PostgreSQL + Redis", "İlisiksel veri icin PostgreSQL; oturum/onbellek icin Redis"],
            ["Dosya Depolama", "AWS S3 veya Cloudflare R2", "Video ve belge depolama; CDN entegrasyonu"],
            ["Video Akisi", "Cloudflare Stream", "Adaptif bit hizi; global CDN; dusuk maliyet"],
            ["Yapay Zeka", "OpenAI API (gpt-4o-mini)", "Kisilestirilmis oneri ve quiz olusturma"],
            ["Kimlik Dogrulama", "Supabase Auth (JWT)", "Hazir auth altyapisi; sosyal giris destegi"],
            ["CI/CD", "GitHub Actions + Vercel", "Otomatik test ve deploy pipeline'i"],
            ["Izleme", "Sentry + Datadog", "Hata takibi ve performans izleme"],
          ].map(([k, t, g], i) => new TableRow({
            children: [
              cell(k, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, bold: true, color: INDIGO, width: 2000, borders: thinBorders }),
              cell(t, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, width: 3680, borders: thinBorders }),
              cell(g, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, width: 3680, borders: thinBorders }),
            ]
          }))
        ]
      }),
      ...blank(1),
      heading2("5.3 Veritabani Semasi (Temel Varliklar)"),
      body("SkillUp'in veritabani tasarimi dort temel varlik etrafinda sekillenmektedir:"),
      ...blank(1),
      bullet("users — id, ad, soyad, email, sifre_hash, rol, profil_foto, olusturma_tarihi"),
      bullet("courses — id, baslik, aciklama, egitmen_id, kategori, sure_dk, seviye, fiyat, durum"),
      bullet("lessons — id, kurs_id, baslik, video_url, sure_sn, sira, ucretsiz_preview"),
      bullet("enrollments — id, kullanici_id, kurs_id, ilerleme_yuzdesi, son_ders_id, tamamlanma_tarihi"),
      bullet("certificates — id, kullanici_id, kurs_id, sertifika_no, qr_kodu, linkedin_url, yayin_tarihi"),
      bullet("quiz_attempts — id, kullanici_id, ders_id, puan, yanit_detayi, tamamlanma_tarihi"),
      bullet("badges — id, ad, ikon, gereksinim_turu, gereksinim_degeri, aciklama"),
      ...blank(1),
      heading2("5.4 Guvenlik Mimarisi"),
      body("Uygulama OWASP Top 10 standartlari dogrultusunda asagidaki guvenlik onlemlerini icerecektir:"),
      ...blank(1),
      bullet("Kimlik Dogrulama: JWT tabanli oturum yonetimi; refresh token rotasyonu; 2FA destegi"),
      bullet("Yetkilendirme: Rol bazli erisim kontrolu (RBAC) — kullanici, egitmen, admin"),
      bullet("Veri Koruma: Tum baglantilarda TLS 1.3; hassas veriler AES-256 ile sifrelendi"),
      bullet("Rate Limiting: API uzerinde dakikada maksimum 100 istek siniri"),
      bullet("Input Dogrulama: Zod ile sunucu tarafi dogrulama; SQL enjeksiyon ve XSS onlemi"),
      bullet("KVKK Uyumlulugu: Kisisel veri isleme log'u; silme/disa aktarma hakki destegi"),
      ...blank(1),
      heading2("5.5 Performans Hedefleri"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [4680, 4680],
        rows: [
          new TableRow({ children: [
            cell("Metrik", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 4680 }),
            cell("Hedef Deger", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 4680 }),
          ]}),
          ...[
            ["Sayfa yuklenme suresi (LCP)", "< 2,5 saniye"],
            ["API yanit suresi (P95)", "< 200 ms"],
            ["Erisebilirlik skoru (Lighthouse)", "> 90"],
            ["Sistem erisilebirligi (SLA)", "%99,5 uptime / yil"],
            ["Esanlik kullanici kapasitesi (MVP)", "10.000 aktif kullanici"],
            ["Video baslatma suresi", "< 3 saniye (CDN ile)"],
          ].map(([k, v], i) => new TableRow({
            children: [
              cell(k, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: true, width: 4680, borders: thinBorders }),
              cell(v, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 4680, borders: thinBorders }),
            ]
          }))
        ]
      }),

      // ════════════════════════════════════════════════
      // 6. FONKSIYONEL GEREKSINIMLER
      // ════════════════════════════════════════════════
      heading1("6. Fonksiyonel Gereksinimler"),
      heading2("6.1 Gereksinim Onceliklendirme (MoSCoW)"),
      body("Gereksinimler MoSCoW metodolojisi kullanilarak onceliklendirilmis; MVP kapsamina Must Have ve Should Have gereksinimleri alinmistir."),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1400, 5200, 2760],
        rows: [
          new TableRow({ children: [
            cell("Oncelik", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1400 }),
            cell("Gereksinim", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 5200 }),
            cell("Faz", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2760 }),
          ]}),
          ...[
            ["MUST", "Kullanici kayit ve giris (email + sosyal)", "MVP — Faz 1"],
            ["MUST", "Kurs kesfet ve arama (filtreli)", "MVP — Faz 1"],
            ["MUST", "Video ders izleme (mikro format)", "MVP — Faz 1"],
            ["MUST", "Ilerleme takibi ve tamamlanma yuzdeleri", "MVP — Faz 1"],
            ["MUST", "Dijital sertifika kazanma ve LinkedIn paylasimi", "MVP — Faz 1"],
            ["MUST", "Quiz ve alıstirma modulu", "MVP — Faz 1"],
            ["SHOULD", "Yapay zeka destekli kurs onerileri", "MVP — Faz 1"],
            ["SHOULD", "Rozet ve gamifikasyon sistemi", "MVP — Faz 1"],
            ["SHOULD", "Push bildirim (gunluk hatirlati)", "MVP — Faz 1"],
            ["COULD", "Topluluk / forum ozelligi", "Faz 2"],
            ["COULD", "Canli ders destegi", "Faz 2"],
            ["WON'T", "AR/VR ogrenme deneyimleri", "Kapsam disi"],
          ].map(([onc, ger, faz], i) => new TableRow({
            children: [
              cell(onc, {
                fill: onc === "MUST" ? "FEE2E2" : onc === "SHOULD" ? "FEF3C7" : onc === "COULD" ? "D1FAE5" : LIGHT_BG,
                color: onc === "MUST" ? "991B1B" : onc === "SHOULD" ? "92400E" : onc === "COULD" ? "065F46" : GRAY,
                bold: true, width: 1400, borders: thinBorders, align: AlignmentType.CENTER
              }),
              cell(ger, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 5200, borders: thinBorders }),
              cell(faz, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2760, borders: thinBorders }),
            ]
          }))
        ]
      }),
      ...blank(1),
      heading2("6.2 Kullanici Hikayeleri (User Stories)"),
      body("Asagidaki kullanici hikayeleri Nazife personasi uzerinden tanimlanmistir:"),
      ...blank(1),
      ...[
        ["US-01", "Kayit Ol", "Nazife olarak, email veya Google ile hizlica kaydolabilmeliyim ki platforma hemen baslasmak icin zaman kaybetmeyeyim."],
        ["US-02", "Kurs Kesfet", "Nazife olarak, ilgi alanlarim ve kariyer hedefime gore filtrelenebilir kurslar gorebileyim; ne kadar sureceğini onceden bileyim."],
        ["US-03", "Mikro Ders Izle", "Nazife olarak, dersleri 5-15 dakikalik parcalar halinde izleyebileyim; otobuste bile tamamlayabileceğim kapsanisik icerikler istiyorum."],
        ["US-04", "Kaldığim Yere Don", "Nazife olarak, uygulamayı kapattıktan sonra tekrar actigimda tam kaldığım yerden devam edebileyim."],
        ["US-05", "Sertifika Kazan", "Nazife olarak, kursu tamamladigimda otomatik olarak dijital sertifika alayim ve LinkedIn profilime bir tikla ekleyebileyim."],
        ["US-06", "Ilerlemeyi Gor", "Nazife olarak, haftalik kac ders yaptığımı ve genel ilerlememimi gosel grafiklerle takip edebileyim."],
      ].flatMap(([id, baslik, hikaye]) => [
        new Paragraph({
          ...sp(100, 40),
          children: [
            new TextRun({ text: `${id}: `, font: "Arial", size: 22, bold: true, color: INDIGO }),
            new TextRun({ text: baslik, font: "Arial", size: 22, bold: true, color: DARK }),
          ]
        }),
        new Paragraph({
          ...sp(0, 100),
          children: [new TextRun({ text: hikaye, font: "Arial", size: 22, color: DARK, italics: true })]
        }),
      ]),

      // ════════════════════════════════════════════════
      // 7. EKONOMIK FIZIBILITE
      // ════════════════════════════════════════════════
      heading1("7. Ekonomik Fizibilite"),
      heading2("7.1 Gelir Modeli"),
      body("SkillUp uc katmanli bir gelir modeli benimseyecektir. Bu model, hem bireysel kullanicilara hem kurumsal musteri segmentine hitap etmekte; surekli ve olculebilir bir nakit akisi saglamaktadir."),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2000, 2500, 2500, 2360],
        rows: [
          new TableRow({ children: [
            cell("Gelir Kaynagi", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("Fiyat", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2500 }),
            cell("Hedef Kullanici", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2500 }),
            cell("Yil 1 Gelir Tahmini", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2360 }),
          ]}),
          ...[
            ["Freemium (Ucretsiz)", "0 TL", "Genis kullanici tabanı", "—"],
            ["Bireysel Premium", "99 TL / ay", "Hedef: 8.000 abone", "9.504.000 TL"],
            ["Yillik Abonelik", "799 TL / yil", "Hedef: 3.000 kullanici", "2.397.000 TL"],
            ["Kurumsal Lisans", "4.900 TL / ay / sirket", "Hedef: 20 sirket", "1.176.000 TL"],
            ["Sertifika Sinavi Ucreti", "149 TL / sınav", "Hedef: 5.000 adet", "745.000 TL"],
          ].map(([k, f, h, t], i) => new TableRow({
            children: [
              cell(k, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: true, width: 2000, borders: thinBorders }),
              cell(f, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2500, borders: thinBorders }),
              cell(h, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2500, borders: thinBorders }),
              cell(t, { fill: i % 2 === 0 ? "D1FAE5" : "ECFDF5", color: t === "—" ? GRAY : "065F46", bold: t !== "—", width: 2360, borders: thinBorders }),
            ]
          })),
          new TableRow({ children: [
            cell("TOPLAM YIL 1 GELİR (TAHMİN)", { fill: INDIGO_LIGHT, bold: true, color: INDIGO, width: 2000, borders: thinBorders }),
            cell("", { fill: INDIGO_LIGHT, width: 2500, borders: thinBorders }),
            cell("", { fill: INDIGO_LIGHT, width: 2500, borders: thinBorders }),
            cell("13.822.000 TL", { fill: INDIGO, bold: true, color: WHITE, width: 2360, borders: headerBorders }),
          ]}),
        ]
      }),
      ...blank(1),
      heading2("7.2 Maliyet Analizi"),
      heading3("MVP Gelistirme Maliyeti (0-6. Ay)"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [5360, 2000, 2000],
        rows: [
          new TableRow({ children: [
            cell("Maliyet Kalemi", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 5360 }),
            cell("Aylik", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("6 Aylik Toplam", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
          ]}),
          ...[
            ["Kıdemli Fullstack Gelistirici (1 kisi)", "35.000 TL", "210.000 TL"],
            ["UI/UX Tasarimci (part-time)", "12.000 TL", "72.000 TL"],
            ["Bulut Altyapisi (AWS / Cloudflare)", "4.500 TL", "27.000 TL"],
            ["Yazilim Lisanslari ve API Ucreti (OpenAI)", "3.500 TL", "21.000 TL"],
            ["Pazarlama ve Kullanici Edinimi", "5.000 TL", "30.000 TL"],
            ["Diger Operasyonel Giderler", "2.500 TL", "15.000 TL"],
          ].map(([k, a, t], i) => new TableRow({
            children: [
              cell(k, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: false, width: 5360, borders: thinBorders }),
              cell(a, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2000, borders: thinBorders }),
              cell(t, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: true, width: 2000, borders: thinBorders }),
            ]
          })),
          new TableRow({ children: [
            cell("MVP GELISTIRME TOPLAM MALIYETI", { fill: INDIGO_LIGHT, bold: true, color: INDIGO, width: 5360, borders: thinBorders }),
            cell("62.500 TL", { fill: INDIGO_LIGHT, bold: true, color: INDIGO, width: 2000, borders: thinBorders }),
            cell("375.000 TL", { fill: INDIGO, bold: true, color: WHITE, width: 2000, borders: headerBorders }),
          ]}),
        ]
      }),
      ...blank(1),
      heading2("7.3 Basabaseven Analizi"),
      body("Bireysel Premium abonelik (99 TL/ay) uzerinden hesaplandıgında:"),
      ...blank(1),
      bullet("Aylik sabit maliyet: 62.500 TL"),
      bullet("Basabaseven abonelik sayisi: 62.500 / 99 = 631 abone"),
      bullet("6. ayda beklenen abone sayisi: 2.500 — Kar marjı: %75"),
      bullet("Tahmini geri odeme suresi: 8 ay"),
      ...blank(1),
      heading2("7.4 3 Yillik Finansal Projeksiyon"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3360, 2000, 2000, 2000],
        rows: [
          new TableRow({ children: [
            cell("Gosterge", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3360 }),
            cell("Yil 1", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("Yil 2", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("Yil 3", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
          ]}),
          ...[
            ["Aktif Kullanici", "25.000", "80.000", "200.000"],
            ["Premium Abone", "3.000", "12.000", "35.000"],
            ["Toplam Gelir", "1,15 M TL", "4,8 M TL", "14,2 M TL"],
            ["Toplam Gider", "1,05 M TL", "2,8 M TL", "6,5 M TL"],
            ["Net Kar / Zarar", "+100K TL", "+2 M TL", "+7,7 M TL"],
            ["EBITDA Marjı", "%8,7", "%41,7", "%54,2"],
          ].map(([k, y1, y2, y3], i) => new TableRow({
            children: [
              cell(k, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: true, width: 3360, borders: thinBorders }),
              cell(y1, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2000, borders: thinBorders }),
              cell(y2, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2000, borders: thinBorders }),
              cell(y3, { fill: i % 2 === 0 ? "D1FAE5" : "ECFDF5", color: "065F46", bold: true, width: 2000, borders: thinBorders }),
            ]
          }))
        ]
      }),

      // ════════════════════════════════════════════════
      // 8. SWOT
      // ════════════════════════════════════════════════
      heading1("8. SWOT Analizi"),
      body("Asagidaki SWOT analizi SkillUp'in ic guclerini, zayiflıklarını, dis firsatlarini ve tehditlerini butuncul bir perspektiften degerlendirilmektedir."),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [4680, 4680],
        rows: [
          new TableRow({ children: [
            cell("GUCLU YONLER (Strengths)", { fill: "065F46", bold: true, color: WHITE, borders: headerBorders, width: 4680 }),
            cell("ZAYIF YONLER (Weaknesses)", { fill: "991B1B", bold: true, color: WHITE, borders: headerBorders, width: 4680 }),
          ]}),
          new TableRow({ children: [
            new TableCell({
              borders: thinBorders, width: { size: 4680, type: WidthType.DXA },
              shading: { fill: "D1FAE5", type: ShadingType.CLEAR },
              margins: { top: 120, bottom: 120, left: 140, right: 140 },
              children: [
                bullet("Mikro ders + yapay zeka onerisi kombinasyonu yerli rakiplerden ayrıstiyor"),
                bullet("LinkedIn entegrasyonu ile sertifikalarin is dunyasında gecerliligini sagliyor"),
                bullet("Mobil oncelikli tasarim; hedef segmentin %78'inin kullanim aliskanlığıyla uyumlu"),
                bullet("Freemium model ile dusuk giris bariyeri; genis kullanici tabani olusturma"),
                bullet("Kapsamli kullanici testi ile dogrulanmis UX kararlari"),
              ]
            }),
            new TableCell({
              borders: thinBorders, width: { size: 4680, type: WidthType.DXA },
              shading: { fill: "FEE2E2", type: ShadingType.CLEAR },
              margins: { top: 120, bottom: 120, left: 140, right: 140 },
              children: [
                bullet("Icerik uretimi yuksek operasyonel maliyet gerektirir; egitmen ekosistemi kurulmali"),
                bullet("Marka bilinirliği sifir — pazar girisinde yuksek pazarlama harcamasi gerekebilir"),
                bullet("Video CDN ve yapay zeka API maliyetleri olcekle orantili artacak"),
                bullet("Kurucu ekip kucuk; hizli buyumede insan kaynagi darbogazı riski"),
              ]
            }),
          ]}),
          new TableRow({ children: [
            cell("FIRSATLAR (Opportunities)", { fill: "1D4ED8", bold: true, color: WHITE, borders: headerBorders, width: 4680 }),
            cell("TEHDITLER (Threats)", { fill: "92400E", bold: true, color: WHITE, borders: headerBorders, width: 4680 }),
          ]}),
          new TableRow({ children: [
            new TableCell({
              borders: thinBorders, width: { size: 4680, type: WidthType.DXA },
              shading: { fill: "DBEAFE", type: ShadingType.CLEAR },
              margins: { top: 120, bottom: 120, left: 140, right: 140 },
              children: [
                bullet("Turkiye EdTech pazari 2025'te 1,2 milyar USD — %18 buyume"),
                bullet("Universite mezun issiziği 2025'te %24 — beceri egitimi talebi yuksek"),
                bullet("Devlet destekleri: KOSGEB dijital donusum hibeleri ve TUBİTAK tesvikleri"),
                bullet("Kurumsal egitim butceleri dijitale kayiyor; B2B segment hizla buyuyor"),
                bullet("Sertifika piyasasi duzenlemesi gelirse yerel platform avantajli konumlanabilir"),
              ]
            }),
            new TableCell({
              borders: thinBorders, width: { size: 4680, type: WidthType.DXA },
              shading: { fill: "FEF3C7", type: ShadingType.CLEAR },
              margins: { top: 120, bottom: 120, left: 140, right: 140 },
              children: [
                bullet("Udemy, Coursera gibi kuresel oyuncularin Turkiye'ye odaklanmasi"),
                bullet("BTK Akademi'nin ucretsiz icerik sunmasi; fiyat baskisi"),
                bullet("Yapay zeka araclari (ChatGPT, Gemini) oğrenme alışkanlıklarını donusturuyor"),
                bullet("Kullanici veri guvenligi ve KVKK uyumu operasyonel maliyet"),
                bullet("Teknoloji yeteneği icin yuksek rekabet — teknik ekip kurmak zorlu"),
              ]
            }),
          ]}),
        ]
      }),

      // ════════════════════════════════════════════════
      // 9. RISK ANALIZI
      // ════════════════════════════════════════════════
      heading1("9. Risk Analizi"),
      body("SkillUp icin tespit edilen riskler; olasilik (1-5) ve etki (1-5) degerlerine gore puanlanmis, risk puani (olasilik x etki) hesaplanmistir. Risk azaltma stratejileri her risk icin ayri tanimlanmistir."),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2800, 920, 920, 920, 3800],
        rows: [
          new TableRow({ children: [
            cell("Risk", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2800 }),
            cell("Olasilik", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 920 }),
            cell("Etki", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 920 }),
            cell("Puan", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 920 }),
            cell("Azaltma Stratejisi", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 3800 }),
          ]}),
          ...[
            ["Kullanici edinim maliyeti beklenenden yuksek", "4", "4", "16", "Organik buyume (SEO, referans) + universite ortaklıkları ile denge", "FEE2E2", "991B1B"],
            ["Anahtar gelistirici ayrilmasi", "3", "5", "15", "Kapsamli dokumantasyon; esli programlama; hisse senedi havuzu", "FEE2E2", "991B1B"],
            ["Kuresel rakiplerin agresif fiyatlama saldirisi", "3", "4", "12", "Yerel odak + dil avantaji + kurumsal segmente pivot", "FEF3C7", "92400E"],
            ["Yapay zeka API maliyet artisi", "3", "3", "9", "Alternatif modeller (Mistral, Llama) ile yedekleme; ozel fine-tuning", "FEF3C7", "92400E"],
            ["KVKK / veri guvenligi ihlali", "2", "5", "10", "Duzenli guvenlik denetimi; sifreleme; veri minimizasyonu politikasi", "FEF3C7", "92400E"],
            ["Icerik kalitesi tutarsizligi", "3", "3", "9", "Egitmen onay sureci; kullanici degerlendirme sistemi; icerik standartlari", "D1FAE5", "065F46"],
            ["Teknik alt yapı kesintisi", "2", "4", "8", "Coklu bölge yedekleme; SLA anlasmali saglayici secimi", "D1FAE5", "065F46"],
            ["Kullanici gizlilik endisesi", "2", "3", "6", "Seffaf veri politikasi; kullanici veri kontrolu; KVKK uyum sayfasi", "D1FAE5", "065F46"],
          ].map(([risk, ol, etki, puan, strateji, bg, color], i) => new TableRow({
            children: [
              cell(risk, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2800, borders: thinBorders }),
              cell(ol, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 920, borders: thinBorders, align: AlignmentType.CENTER }),
              cell(etki, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 920, borders: thinBorders, align: AlignmentType.CENTER }),
              cell(puan, { fill: bg, color: color, bold: true, width: 920, borders: thinBorders, align: AlignmentType.CENTER }),
              cell(strateji, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 3800, borders: thinBorders }),
            ]
          }))
        ]
      }),
      ...blank(1),
      body("Risk puani 12 ve uzeri 'Yuksek Risk', 8-11 arasi 'Orta Risk', 7 ve altı 'Dusuk Risk' olarak siniflandirilmistir. Yuksek riskler icin 30 gun icinde azaltma planinın hayata gecirilmesi onerilmektedir."),

      // ════════════════════════════════════════════════
      // 10. ZAMAN PLANI (GANTT)
      // ════════════════════════════════════════════════
      heading1("10. Zaman Plani"),
      heading2("10.1 Gelistirme Fazlari"),
      body("SkillUp uc faz halinde gelistirilecektir. Asagidaki tablo her fazin kapsamini, sure ve teslimat hedeflerini ozetlemektedir."),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [1600, 1400, 2000, 4360],
        rows: [
          new TableRow({ children: [
            cell("Faz", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1600 }),
            cell("Sure", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 1400 }),
            cell("Hedef", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("Teslimatlar", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 4360 }),
          ]}),
          ...[
            ["Faz 0 — Hazirlik", "Hft 1-2", "Temel kurulum", "Proje yapisi, CI/CD, veritabani semasi, tasarim sistemi"],
            ["Faz 1 — MVP Core", "Hft 3-10", "Calisan MVP", "Kayit/giris, kurs izleme, ilerleme, quiz, sertifika, LinkedIn paylasimi"],
            ["Faz 2 — AI + Gamification", "Hft 11-18", "AI oneri + rozetler", "Yapay zeka oneri motoru, rozet sistemi, push bildirim"],
            ["Faz 3 — Kurumsal + Topluluk", "Hft 19-26", "B2B + sosyal", "Kurumsal panel, topluluk/forum, isverenlerle entegrasyon"],
          ].map(([faz, sure, hedef, test], i) => new TableRow({
            children: [
              cell(faz, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, bold: true, color: INDIGO, width: 1600, borders: thinBorders }),
              cell(sure, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, width: 1400, borders: thinBorders }),
              cell(hedef, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, bold: true, width: 2000, borders: thinBorders }),
              cell(test, { fill: i % 2 === 0 ? INDIGO_LIGHT : WHITE, width: 4360, borders: thinBorders }),
            ]
          }))
        ]
      }),
      ...blank(1),
      heading2("10.2 Sprint Plani (Gantt)"),
      body("Asagidaki Gantt tablosu MVP fazinin 10 haftali sprint planini gostermektedir. Her sprint 2 hafta sureli olup belirli teslimat hedefleri icermektedir."),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2600, 670, 670, 670, 670, 670, 670, 670, 670, 670, 670],
        rows: [
          new TableRow({ children: [
            cell("Sprint / Görev", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2600 }),
            ...Array.from({ length: 10 }, (_, i) => cell(`H${i+1}`, { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 670, align: AlignmentType.CENTER }))
          ]}),
          ...[
            ["1. Altyapi + Kimlik Dogrulama", [1,1,0,0,0,0,0,0,0,0]],
            ["2. Kurs + Ders Modulu", [0,0,1,1,0,0,0,0,0,0]],
            ["3. Video Oynatici + CDN", [0,0,1,1,0,0,0,0,0,0]],
            ["4. Ilerleme Takibi", [0,0,0,0,1,1,0,0,0,0]],
            ["5. Quiz Modulu", [0,0,0,0,1,1,0,0,0,0]],
            ["6. Sertifika + LinkedIn", [0,0,0,0,0,0,1,1,0,0]],
            ["7. AI Oneri Motoru", [0,0,0,0,0,0,0,0,1,1]],
            ["8. Test + Deployment", [0,0,0,0,0,0,1,1,1,1]],
          ].map(([gorev, plan], i) => new TableRow({
            children: [
              cell(gorev, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: false, width: 2600, borders: thinBorders }),
              ...plan.map(p => cell(p ? "▓" : "", {
                fill: p ? INDIGO : (i % 2 === 0 ? LIGHT_BG : WHITE),
                color: WHITE,
                width: 670, borders: thinBorders, align: AlignmentType.CENTER
              }))
            ]
          }))
        ]
      }),
      ...blank(1),
      heading2("10.3 Ekip Yapisi"),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2500, 2000, 4860],
        rows: [
          new TableRow({ children: [
            cell("Rol", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2500 }),
            cell("Basi Aylik Maliyet", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("Sorumluluklar", { fill: INDIGO, bold: true, color: WHITE, borders: headerBorders, width: 4860 }),
          ]}),
          ...[
            ["Kıdemli Fullstack Gelistirici", "35.000 TL", "Mimari tasarim, backend API, CI/CD pipeline"],
            ["UI/UX Tasarimci (part-time)", "12.000 TL", "Figma prototip, tasarim sistemi, kullanici testi"],
            ["Product Manager (Kurucu)", "—", "Yol haritasi, paydas yonetimi, metrik izleme"],
            ["Icerik Koordinatoru (Faz 2)", "15.000 TL", "Egitmen iliskileri, icerik kalite kontrolu"],
          ].map(([r, m, s], i) => new TableRow({
            children: [
              cell(r, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, bold: true, width: 2500, borders: thinBorders }),
              cell(m, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 2000, borders: thinBorders }),
              cell(s, { fill: i % 2 === 0 ? LIGHT_BG : WHITE, width: 4860, borders: thinBorders }),
            ]
          }))
        ]
      }),

      // ════════════════════════════════════════════════
      // 11. SONUC
      // ════════════════════════════════════════════════
      heading1("11. Sonuc ve Oneriler"),
      body("Bu fizibilite calismasi, SkillUp'in teknik, ekonomik ve stratejik acidan gerceklestirilebilir oldugunu kapsamli bicimde ortaya koymustur. Asagıdaki uc temel sonuca ulasilmistir:"),
      ...blank(1),
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2000, 7360],
        rows: [
          new TableRow({ children: [
            cell("Teknik Fizibilite", { fill: GREEN, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("GERCEKLESTIRILEBILIR — Mevcut teknoloji yığını (React Native, Node.js, PostgreSQL, OpenAI API) ile 6 ayda calisan MVP olusturulabilir. Mimari, olceklendirmeye ve gelecek ozelliklere hazirdir.", { fill: "D1FAE5", color: "065F46", width: 7360, borders: thinBorders }),
          ]}),
          new TableRow({ children: [
            cell("Ekonomik Fizibilite", { fill: GREEN, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("GERCEKLESTIRILEBILIR — Freemium + abonelik + kurumsal lisans modeli ile ilk yil 1,15M TL gelir beklenmekte; geri odeme suresi 8 ay olarak hesaplanmistir.", { fill: "D1FAE5", color: "065F46", width: 7360, borders: thinBorders }),
          ]}),
          new TableRow({ children: [
            cell("Pazar Fizibilite", { fill: GREEN, bold: true, color: WHITE, borders: headerBorders, width: 2000 }),
            cell("GERCEKLESTIRILEBILIR — Turkiye EdTech pazarinda mikro ogrenme ve AI oneri kombinasyonunu sunan yerel rakip bulunmamaktadir. Ürün-pazar uyumu kullanici testiyle dogrulanmistir.", { fill: "D1FAE5", color: "065F46", width: 7360, borders: thinBorders }),
          ]}),
        ]
      }),
      ...blank(1),
      heading2("Oneriler"),
      bullet("MVP kapsamini 5 temel ozellikle sinirli tut; Topluluk ve Canli Ders ozelliklerini 2. faza bırak."),
      bullet("Universite is birlikleri ile erken baslati; kampus ici organik buyume en dusuk kullanici edinim maliyetini saglar."),
      bullet("LinkedIn entegrasyonu ve sertifika QR dogrulama ozelligine yuksek oncelik ver — kullanici testinde en yuksek heyecan yaratan ozellikti."),
      bullet("Ilk 6 ayda isverenlerden en az 3 sertifika ortaklik anlasmasi imzala; sertifikanin is degerini kanıtla."),
      bullet("KVKK uyumunu bastan insa et, sonradan ekleme; veri guvenligi hem yasal zorunluluk hem rekabet avantajidir."),

      // ════════════════════════════════════════════════
      // 12. KAYNAKCA
      // ════════════════════════════════════════════════
      heading1("12. Kaynakca"),
      ...[
        "Global E-Learning Market Report 2024-2030, Grand View Research, 2024.",
        "LinkedIn Workplace Learning Report 2024, LinkedIn Corporation.",
        "Turkiye EdTech Ekosistemi Raporu 2025, Turkiye Girisim Ekosistemi (TGE).",
        "Yuksekogretim Istatistikleri 2024-2025, YOK (Yuksekogretim Kurulu).",
        "OWASP Top 10 Web Application Security Risks, OWASP Foundation, 2021.",
        "React Native Documentation, Meta Platforms Inc., 2024. https://reactnative.dev",
        "Next.js Documentation, Vercel Inc., 2024. https://nextjs.org",
        "OpenAI API Reference, OpenAI, 2024. https://platform.openai.com",
        "Kisisel Verilerin Korunmasi Kanunu (KVKK) No. 6698, Resmi Gazete, 2016.",
        "MoSCoW Prioritization Technique, Agile Alliance, 2023.",
        "Startup Financial Modeling Best Practices, Y Combinator, 2024.",
        "Udemy Business Report: Workplace Learning Trends, Udemy, 2024.",
      ].map((ref, i) => new Paragraph({
        numbering: { reference: "numbers", level: 0 },
        ...sp(80, 80),
        children: [new TextRun({ text: ref, font: "Arial", size: 20, color: DARK })]
      })),

    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("SkillUp_Fizibilite_Raporu_NazifeFidanol.docx", buffer);
  console.log("Rapor olusturuldu: SkillUp_Fizibilite_Raporu_NazifeFidanol.docx");
});
