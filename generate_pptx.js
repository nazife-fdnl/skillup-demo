const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Nazife Fidanol";
pres.title = "SkillUp — Fizibilite Sunumu";

// ── Renkler ──────────────────────────────────────────
const INDIGO = "4F46E5";
const INDIGO_D = "3730A3";
const CYAN = "06B6D4";
const AMBER = "F59E0B";
const DARK = "1E1B4B";
const WHITE = "FFFFFF";
const LIGHT = "F8FAFC";
const GRAY = "6B7280";
const GREEN = "10B981";
const RED = "EF4444";
const INDIGO_L = "EEF2FF";

// ── Yardımcı Fonksiyonlar ─────────────────────────────
function bgRect(slide, color) {
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 5.625, fill: { color } });
}

function accentLeft(slide, color) {
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.12, h: 5.625, fill: { color } });
}

function titleBox(slide, title, sub) {
  slide.addText(title, {
    x: 0.25, y: 0.22, w: 9.5, h: 0.55,
    fontSize: 26, bold: true, color: DARK, fontFace: "Arial", margin: 0
  });
  if (sub) {
    slide.addShape(pres.shapes.RECTANGLE, { x: 0.25, y: 0.82, w: 1.2, h: 0.04, fill: { color: INDIGO } });
    slide.addText(sub, {
      x: 0.25, y: 0.88, w: 9, h: 0.3,
      fontSize: 12, color: GRAY, fontFace: "Arial", margin: 0
    });
  }
}

function card(slide, x, y, w, h, color) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h,
    fill: { color: color || WHITE },
    shadow: { type: "outer", color: "000000", blur: 8, offset: 2, angle: 135, opacity: 0.08 },
    line: { color: "E5E7EB", width: 0.5 }
  });
}

function statCard(slide, x, y, num, label, bg) {
  card(slide, x, y, 2.1, 1.3, bg || INDIGO);
  slide.addText(num, {
    x, y: y + 0.18, w: 2.1, h: 0.65,
    fontSize: 34, bold: true, color: WHITE, align: "center", fontFace: "Arial", margin: 0
  });
  slide.addText(label, {
    x, y: y + 0.88, w: 2.1, h: 0.3,
    fontSize: 11, color: "C7D2FE", align: "center", fontFace: "Arial", margin: 0
  });
}

function pill(slide, x, y, text, bg, fg) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w: 1.5, h: 0.3, fill: { color: bg || INDIGO }, rectRadius: 0.15
  });
  slide.addText(text, {
    x, y, w: 1.5, h: 0.3,
    fontSize: 9, bold: true, color: fg || WHITE, align: "center", fontFace: "Arial", margin: 0
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 1 — KAPAK
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, DARK);

  // Sol taraf — gradient efekti
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 5.5, h: 5.625, fill: { color: INDIGO } });
  sl.addShape(pres.shapes.RECTANGLE, { x: 5.5, y: 0, w: 4.5, h: 5.625, fill: { color: DARK } });

  // Logo / İsim
  sl.addText("SkillUp", {
    x: 0.5, y: 1.2, w: 4.5, h: 1.2,
    fontSize: 64, bold: true, color: WHITE, fontFace: "Arial", margin: 0
  });
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 2.55, w: 2.5, h: 0.05, fill: { color: CYAN } });
  sl.addText("Kişisel Gelişim ve Sertifika Platformu", {
    x: 0.5, y: 2.7, w: 4.5, h: 0.5,
    fontSize: 14, color: "C7D2FE", fontFace: "Arial", margin: 0
  });
  sl.addText("FİZİBİLİTE SUNUMU", {
    x: 0.5, y: 3.35, w: 4.5, h: 0.4,
    fontSize: 12, color: CYAN, bold: true, charSpacing: 4, fontFace: "Arial", margin: 0
  });

  // Sağ taraf — bilgiler
  sl.addText("Hazırlayan", { x: 6.1, y: 1.5, w: 3.5, h: 0.3, fontSize: 10, color: GRAY, fontFace: "Arial", margin: 0 });
  sl.addText("Nazife Fidanol", { x: 6.1, y: 1.85, w: 3.5, h: 0.45, fontSize: 22, bold: true, color: WHITE, fontFace: "Arial", margin: 0 });
  sl.addText("Nişantaşı Üniversitesi\nBilgisayar Mühendisliği — 3. Sınıf", {
    x: 6.1, y: 2.38, w: 3.5, h: 0.6, fontSize: 11, color: GRAY, fontFace: "Arial", margin: 0
  });
  sl.addText("Yazılım Mühendisliği Dersi\nENFYL-851502 — Mayıs 2026", {
    x: 6.1, y: 3.1, w: 3.5, h: 0.55, fontSize: 11, color: GRAY, fontFace: "Arial", margin: 0
  });

  // Alt bar
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.2, w: 10, h: 0.425, fill: { color: CYAN } });
  sl.addText("Fizibilite Raporu • Yazılım Yaşam Döngüsü Metodolojisi", {
    x: 0.3, y: 5.22, w: 9.4, h: 0.38,
    fontSize: 11, color: DARK, bold: true, fontFace: "Arial", margin: 0
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 2 — İÇERİK
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, LIGHT);
  accentLeft(sl, INDIGO);

  sl.addText("İçindekiler", {
    x: 0.35, y: 0.25, w: 9, h: 0.55,
    fontSize: 28, bold: true, color: DARK, fontFace: "Arial", margin: 0
  });

  const items = [
    ["01", "Proje Tanımı ve Problem", INDIGO],
    ["02", "Pazar Analizi", "0369A1"],
    ["03", "Planlama (Kaynaklar + Maliyet)", "0F766E"],
    ["04", "Sistem Analizi (Gereksinimler)", "6D28D9"],
    ["05", "Tasarım (Mimari + Modüller)", "B45309"],
    ["06", "Gerçekleştirim + Test + Bakım", "BE185D"],
    ["07", "SWOT ve Risk Analizi", "047857"],
    ["08", "Ekonomik Fizibilite", "B91C1C"],
    ["09", "Sonuç ve Öneriler", DARK],
  ];

  items.forEach(([num, text, color], i) => {
    const col = i < 5 ? 0 : 1;
    const row = i < 5 ? i : i - 5;
    const x = col === 0 ? 0.35 : 5.2;
    const y = 1.05 + row * 0.82;

    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.6, h: 0.65, fill: { color: WHITE },
      shadow: { type: "outer", color: "000000", blur: 5, offset: 1, angle: 135, opacity: 0.07 },
      line: { color: "E5E7EB", width: 0.5 }
    });
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.08, h: 0.65, fill: { color } });
    sl.addText(num, { x: x + 0.15, y: y + 0.12, w: 0.45, h: 0.4, fontSize: 16, bold: true, color, fontFace: "Arial", margin: 0 });
    sl.addText(text, { x: x + 0.65, y: y + 0.14, w: 3.8, h: 0.38, fontSize: 12, color: DARK, fontFace: "Arial", margin: 0 });
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 3 — PROBLEM TANIMI
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, LIGHT);
  accentLeft(sl, INDIGO);
  titleBox(sl, "Problem Tanımı", "Türkiye'de eğitim platformlarındaki üç kritik açık");

  const probs = [
    ["⏱", "Zaman Kısıtı", "Öğrencilerin %73'ü uzun video dersleri tamamlayamıyor", RED],
    ["😔", "Motivasyon Kaybı", "İlerleme takibi olmayan platformlarda 30. günde elde tutma %12'ye düşüyor", AMBER],
    ["🏅", "Sertifika Güvensizliği", "İşverenlerin %61'i online sertifikalara şüpheyle yaklaşıyor", INDIGO],
  ];

  probs.forEach(([icon, title, desc, color], i) => {
    const x = 0.35 + i * 3.2;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.3, w: 3.0, h: 3.5, fill: { color: WHITE },
      shadow: { type: "outer", color: "000000", blur: 10, offset: 2, angle: 135, opacity: 0.1 },
      line: { color: "E5E7EB", width: 0.5 }
    });
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.3, w: 3.0, h: 0.08, fill: { color } });
    sl.addText(icon, { x, y: 1.5, w: 3.0, h: 0.7, fontSize: 36, align: "center", fontFace: "Arial", margin: 0 });
    sl.addText(title, { x: x + 0.15, y: 2.32, w: 2.7, h: 0.4, fontSize: 14, bold: true, color: DARK, align: "center", fontFace: "Arial", margin: 0 });
    sl.addText(desc, { x: x + 0.15, y: 2.85, w: 2.7, h: 1.1, fontSize: 11, color: GRAY, align: "center", fontFace: "Arial", margin: 0 });
    sl.addText("SkillUp bunu çözüyor →", { x: x + 0.1, y: 4.35, w: 2.8, h: 0.28, fontSize: 10, bold: true, color, fontFace: "Arial", margin: 0, align: "center" });
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 4 — ÇÖZÜM / UYGULAMA
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();

  // Sol yarı – Indigo
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 4.8, h: 5.625, fill: { color: INDIGO } });
  sl.addText("SkillUp", { x: 0.4, y: 0.5, w: 4.0, h: 0.8, fontSize: 42, bold: true, color: WHITE, fontFace: "Arial", margin: 0 });
  sl.addText("Kişisel Gelişim ve\nSertifika Platformu", { x: 0.4, y: 1.4, w: 4.0, h: 0.8, fontSize: 16, color: "C7D2FE", fontFace: "Arial", margin: 0 });

  const features = [
    ["🎯", "Kişiselleştirilmiş YZ Öneri"],
    ["📱", "Mikro Ders Formatı (5-15 dk)"],
    ["📈", "Görsel İlerleme Takibi"],
    ["🏅", "LinkedIn Sertifikası"],
    ["✨", "Rozet ve Gamifikasyon"],
    ["🔒", "KVKK Uyumlu Güvenlik"],
  ];
  features.forEach(([icon, text], i) => {
    sl.addText(`${icon}  ${text}`, {
      x: 0.4, y: 2.45 + i * 0.48, w: 4.1, h: 0.38,
      fontSize: 12, color: WHITE, fontFace: "Arial", margin: 0
    });
  });

  // Sağ yarı – Ekranlar
  sl.addShape(pres.shapes.RECTANGLE, { x: 4.8, y: 0, w: 5.2, h: 5.625, fill: { color: LIGHT } });
  sl.addText("6 Ana Bölüm", { x: 5.0, y: 0.3, w: 4.8, h: 0.5, fontSize: 20, bold: true, color: DARK, fontFace: "Arial", margin: 0 });

  const bolumler = [
    ["🔭 Keşfet", "Kişiselleştirilmiş kurs önerileri", INDIGO],
    ["📚 Derslerim", "Mikro format; kaldığın yerden devam", "0369A1"],
    ["✏️ Alıştırmalar", "Quiz ve pratik görevler", "6D28D9"],
    ["📊 İlerleme", "Haftalık grafik, rozet sistemi", "0F766E"],
    ["🏅 Sertifikalarım", "LinkedIn + QR doğrulama", AMBER],
    ["💬 Topluluk", "Soru-cevap ve eğitmen etkileşimi", GRAY],
  ];

  bolumler.forEach(([title, desc, color], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 5.05 + col * 2.5;
    const y = 1.0 + row * 1.45;
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.3, h: 1.25, fill: { color: WHITE },
      line: { color: "E5E7EB", width: 0.5 },
      shadow: { type: "outer", color: "000000", blur: 5, offset: 1, angle: 135, opacity: 0.07 }
    });
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.06, h: 1.25, fill: { color } });
    sl.addText(title, { x: x + 0.15, y: y + 0.12, w: 2.05, h: 0.35, fontSize: 11, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
    sl.addText(desc, { x: x + 0.15, y: y + 0.52, w: 2.05, h: 0.58, fontSize: 10, color: GRAY, fontFace: "Arial", margin: 0 });
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 5 — PAZAR ANALİZİ
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, LIGHT);
  accentLeft(sl, CYAN);
  titleBox(sl, "Pazar Analizi", "Türkiye EdTech pazarı hızla büyüyor");

  // Büyük stat kartları
  const stats = [
    ["1,2 Mrd USD", "Pazar Büyüklüğü (2025)", INDIGO],
    ["%18,3", "Yıllık Büyüme (CAGR)", CYAN],
    ["8,4 Milyon", "Üniversite Öğrencisi (hedef kitle)", "6D28D9"],
    ["%67", "Mobil Öğrenme Payı", AMBER],
  ];
  stats.forEach(([num, label, color], i) => {
    const x = 0.3 + i * 2.38;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.1, w: 2.15, h: 1.5, fill: { color },
      shadow: { type: "outer", color: "000000", blur: 10, offset: 2, angle: 135, opacity: 0.2 }
    });
    sl.addText(num, { x, y: 1.22, w: 2.15, h: 0.75, fontSize: 26, bold: true, color: WHITE, align: "center", fontFace: "Arial", margin: 0 });
    sl.addText(label, { x: x + 0.1, y: 2.0, w: 1.95, h: 0.45, fontSize: 10, color: "C7D2FE", align: "center", fontFace: "Arial", margin: 0 });
  });

  // Rekabet tablosu
  sl.addText("Rekabet Konumlandırması", {
    x: 0.3, y: 2.82, w: 9.4, h: 0.35, fontSize: 14, bold: true, color: DARK, fontFace: "Arial", margin: 0
  });

  const cols = ["SkillUp", "Udemy", "Coursera", "BTK Akademi"];
  const colW = 1.8;
  const colX = [2.2, 4.15, 6.05, 7.95];
  cols.forEach((c, i) => {
    sl.addShape(pres.shapes.RECTANGLE, {
      x: colX[i], y: 3.2, w: colW, h: 0.32,
      fill: { color: i === 0 ? INDIGO : "E5E7EB" }
    });
    sl.addText(c, {
      x: colX[i], y: 3.2, w: colW, h: 0.32,
      fontSize: 10, bold: true, color: i === 0 ? WHITE : DARK, align: "center", fontFace: "Arial", margin: 0
    });
  });

  const rows = [
    ["Türkçe Mikro Ders", ["✓", "✗", "✗", "✗"]],
    ["YZ Öneri Sistemi", ["✓", "✗", "Kısmi", "✗"]],
    ["LinkedIn Sertifika", ["✓", "✓", "✓", "✗"]],
    ["Freemium Model", ["✓", "✗", "Kısmi", "✓"]],
  ];
  rows.forEach(([label, vals], ri) => {
    const y = 3.56 + ri * 0.4;
    sl.addText(label, { x: 0.3, y, w: 1.85, h: 0.35, fontSize: 10, color: DARK, fontFace: "Arial", margin: 0 });
    vals.forEach((v, ci) => {
      const fill = v === "✓" ? "D1FAE5" : v === "✗" ? "FEE2E2" : "FEF9C3";
      const color = v === "✓" ? "065F46" : v === "✗" ? "991B1B" : "92400E";
      sl.addShape(pres.shapes.RECTANGLE, { x: colX[ci], y, w: colW, h: 0.35, fill: { color: ri % 2 === 0 ? fill : "F9FAFB" }, line: { color: "E5E7EB", width: 0.3 } });
      sl.addText(v, { x: colX[ci], y, w: colW, h: 0.35, fontSize: 10, bold: v !== "Kısmi", color: v === "✓" ? "065F46" : v === "✗" ? "991B1B" : "92400E", align: "center", fontFace: "Arial", margin: 0 });
    });
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 6 — PLANLAMA
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, LIGHT);
  accentLeft(sl, "0F766E");
  titleBox(sl, "Planlama", "Kaynaklar, maliyet kestirimi ve proje planı");

  // Sol – İnsan Kaynakları
  sl.addText("İnsan Kaynakları", { x: 0.35, y: 1.1, w: 4.5, h: 0.35, fontSize: 13, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
  const team = [
    ["👨‍💻", "Kıdemli Fullstack Geliştirici", "26 hafta"],
    ["🎨", "UI/UX Tasarımcı", "18 hafta"],
    ["📋", "Proje Yöneticisi (Kurucu)", "26 hafta"],
    ["🧪", "Test Uzmanı", "8 hafta"],
  ];
  team.forEach(([icon, role, duration], i) => {
    const y = 1.55 + i * 0.8;
    sl.addShape(pres.shapes.RECTANGLE, { x: 0.35, y, w: 4.5, h: 0.65, fill: { color: WHITE }, line: { color: "E5E7EB", width: 0.5 } });
    sl.addText(icon, { x: 0.45, y: y + 0.1, w: 0.5, h: 0.45, fontSize: 18, fontFace: "Arial", margin: 0 });
    sl.addText(role, { x: 1.0, y: y + 0.08, w: 2.5, h: 0.28, fontSize: 11, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
    sl.addText(duration, { x: 1.0, y: y + 0.35, w: 2.5, h: 0.22, fontSize: 10, color: GRAY, fontFace: "Arial", margin: 0 });
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 3.8, y: y + 0.18, w: 0.9, h: 0.28, fill: { color: INDIGO_L }, rectRadius: 0.1 });
    sl.addText(duration, { x: 3.8, y: y + 0.18, w: 0.9, h: 0.28, fontSize: 9, color: INDIGO, align: "center", fontFace: "Arial", margin: 0 });
  });

  // Sağ – Maliyet
  sl.addText("Maliyet Kestirimi (6 Ay MVP)", { x: 5.1, y: 1.1, w: 4.5, h: 0.35, fontSize: 13, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
  const costs = [
    ["Fullstack Geliştirici", "210.000 TL", 56],
    ["UI/UX Tasarımcı", "72.000 TL", 19],
    ["Bulut Altyapısı", "27.000 TL", 7],
    ["API Ücretleri", "21.000 TL", 6],
    ["Pazarlama", "30.000 TL", 8],
    ["Diğer", "15.000 TL", 4],
  ];
  costs.forEach(([label, amount, pct], i) => {
    const y = 1.55 + i * 0.65;
    sl.addText(label, { x: 5.1, y, w: 2.0, h: 0.3, fontSize: 10, color: DARK, fontFace: "Arial", margin: 0 });
    sl.addShape(pres.shapes.RECTANGLE, { x: 7.15, y: y + 0.05, w: (pct / 100) * 2.0, h: 0.22, fill: { color: INDIGO } });
    sl.addShape(pres.shapes.RECTANGLE, { x: 7.15, y: y + 0.05, w: 2.0, h: 0.22, fill: { color: "00000000" }, line: { color: "E5E7EB", width: 0.5 } });
    sl.addText(amount, { x: 9.18, y, w: 0.7, h: 0.3, fontSize: 9, bold: true, color: INDIGO, fontFace: "Arial", margin: 0 });
  });

  sl.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 5.1, w: 4.7, h: 0.38, fill: { color: INDIGO } });
  sl.addText("TOPLAM: 375.000 TL", {
    x: 5.1, y: 5.1, w: 4.7, h: 0.38, fontSize: 13, bold: true, color: WHITE, align: "center", fontFace: "Arial", margin: 0
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 7 — SİSTEM ANALİZİ
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, LIGHT);
  accentLeft(sl, "6D28D9");
  titleBox(sl, "Sistem Analizi", "Gereksinimler, kullanıcı hikayeleri ve veri modeli");

  // İşlevsel Gereksinimler
  sl.addText("Temel İşlevsel Gereksinimler", { x: 0.35, y: 1.1, w: 9.3, h: 0.35, fontSize: 13, bold: true, color: DARK, fontFace: "Arial", margin: 0 });

  const reqs = [
    ["GRQ-01", "Kullanıcı kayıt ve giriş (email / Google)", "KRİTİK", RED],
    ["GRQ-03", "Mikro ders formatında video izleme (≤15 dk)", "KRİTİK", RED],
    ["GRQ-04", "Kaldığı yerden devam etme — otomatik kayıt", "KRİTİK", RED],
    ["GRQ-07", "Kurs tamamlayınca otomatik dijital sertifika", "KRİTİK", RED],
    ["GRQ-08", "Sertifika LinkedIn + QR doğrulama", "YÜKSEK", AMBER],
    ["GRQ-09", "YZ tabanlı kişiselleştirilmiş kurs önerisi", "YÜKSEK", AMBER],
  ];
  reqs.forEach(([code, text, pri, color], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = col === 0 ? 0.35 : 5.1;
    const y = 1.58 + row * 0.88;
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.55, h: 0.72, fill: { color: WHITE }, line: { color: "E5E7EB", width: 0.5 } });
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.07, h: 0.72, fill: { color } });
    sl.addText(code, { x: x + 0.15, y: y + 0.08, w: 0.9, h: 0.25, fontSize: 9, bold: true, color, fontFace: "Arial", margin: 0 });
    sl.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 3.6, y: y + 0.06, w: 0.8, h: 0.22, fill: { color: color === RED ? "FEE2E2" : "FEF3C7" }, rectRadius: 0.08 });
    sl.addText(pri, { x: x + 3.6, y: y + 0.06, w: 0.8, h: 0.22, fontSize: 8, bold: true, color, align: "center", fontFace: "Arial", margin: 0 });
    sl.addText(text, { x: x + 0.15, y: y + 0.33, w: 4.2, h: 0.32, fontSize: 10, color: DARK, fontFace: "Arial", margin: 0 });
  });

  // Kullanıcı Testi
  sl.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.7, w: 9.3, h: 0.7, fill: { color: INDIGO },
    shadow: { type: "outer", color: "000000", blur: 6, offset: 1, angle: 135, opacity: 0.15 }
  });
  sl.addText("👥  Kullanıcı Testi: 3 kişi test etti — Elif (4,0/5), Mert (3,0/5), Selin (4,0/5) →", {
    x: 0.5, y: 4.72, w: 6.5, h: 0.3, fontSize: 11, color: WHITE, fontFace: "Arial", margin: 0
  });
  sl.addText("Ort. 3,7 / 5,0", {
    x: 7.7, y: 4.72, w: 1.8, h: 0.3, fontSize: 16, bold: true, color: CYAN, align: "right", fontFace: "Arial", margin: 0
  });
  sl.addText("Ana Bulgu: Sertifika paylaşımı, LinkedIn entegrasyonu ve ders süresi gösterimi → Tüm MVP'ye alındı", {
    x: 0.5, y: 5.04, w: 9.0, h: 0.25, fontSize: 9, color: "C7D2FE", fontFace: "Arial", margin: 0
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 8 — TASARIM + GERÇEKLEŞTİRİM
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, LIGHT);
  accentLeft(sl, AMBER);
  titleBox(sl, "Tasarım ve Gerçekleştirim", "Mimari, teknoloji seçimi ve geliştirme ortamı");

  // Katman mimarisi
  sl.addText("Sistem Mimarisi — 4 Katman", { x: 0.35, y: 1.1, w: 5.5, h: 0.35, fontSize: 13, bold: true, color: DARK, fontFace: "Arial", margin: 0 });

  const layers = [
    ["Sunum Katmanı", "React Native + Next.js 15", CYAN],
    ["API Katmanı", "Node.js + Fastify (TypeScript)", INDIGO],
    ["Servis Katmanı", "Auth • Kurs • Sertifika • YZ • Bildirim", "6D28D9"],
    ["Veri Katmanı", "PostgreSQL + Redis + Cloudflare R2", DARK],
  ];
  layers.forEach(([layer, tech, color], i) => {
    const y = 1.58 + i * 0.85;
    sl.addShape(pres.shapes.RECTANGLE, { x: 0.35, y, w: 5.3, h: 0.7, fill: { color },
      shadow: { type: "outer", color: "000000", blur: 5, offset: 1, angle: 135, opacity: 0.15 }
    });
    sl.addText(layer, { x: 0.5, y: y + 0.06, w: 2.0, h: 0.28, fontSize: 11, bold: true, color: WHITE, fontFace: "Arial", margin: 0 });
    sl.addText(tech, { x: 0.5, y: y + 0.35, w: 5.0, h: 0.25, fontSize: 10, color: "C7D2FE", fontFace: "Arial", margin: 0 });
    if (i < 3) {
      sl.addShape(pres.shapes.LINE, { x: 2.8, y: y + 0.7, w: 0, h: 0.15, line: { color: "CBD5E1", width: 1 } });
    }
  });

  // Teknoloji Seçimi
  sl.addText("Teknoloji Seçim Gerekçeleri", { x: 5.9, y: 1.1, w: 3.8, h: 0.35, fontSize: 13, bold: true, color: DARK, fontFace: "Arial", margin: 0 });

  const techs = [
    ["📱", "React Native", "Tek kod tabanı iOS+Android; %90 kod paylaşımı"],
    ["🗄️", "PostgreSQL", "ACID uyumu + JSON desteği; ilişkisel veri modeli"],
    ["🤖", "OpenAI API", "gpt-4o-mini ile kişiselleştirilmiş kurs önerisi"],
    ["☁️", "AWS + Cloudflare", "CDN + video akışı + otomatik yedekleme"],
  ];
  techs.forEach(([icon, name, desc], i) => {
    const y = 1.58 + i * 0.95;
    sl.addShape(pres.shapes.RECTANGLE, { x: 5.9, y, w: 3.8, h: 0.8, fill: { color: WHITE }, line: { color: "E5E7EB", width: 0.5 } });
    sl.addText(icon, { x: 5.98, y: y + 0.1, w: 0.5, h: 0.5, fontSize: 20, fontFace: "Arial", margin: 0 });
    sl.addText(name, { x: 6.52, y: y + 0.08, w: 3.0, h: 0.28, fontSize: 11, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
    sl.addText(desc, { x: 6.52, y: y + 0.38, w: 3.1, h: 0.35, fontSize: 9, color: GRAY, fontFace: "Arial", margin: 0 });
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 9 — TEST + BAKIM
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, LIGHT);
  accentLeft(sl, "BE185D");
  titleBox(sl, "Test, Doğrulama ve Bakım", "Kalite güvencesi ve uzun vadeli sürdürülebilirlik");

  // Test türleri
  sl.addText("Test Stratejisi", { x: 0.35, y: 1.1, w: 4.5, h: 0.35, fontSize: 13, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
  const tests = [
    ["⬛ Siyah Kutu Testi", "İşlevsellik gereksinim odaklı; kullanıcı hikayeleriyle birebir eşleştirildi"],
    ["⬜ Beyaz Kutu Testi", "Kod mantığı; %80 birim test kapsamı hedefi — Jest ile"],
    ["🔗 Entegrasyon Testi", "Tüm API endpoint'leri — Supertest + Postman koleksiyonu"],
    ["👤 Kullanıcı Kabul Testi", "3 gerçek kullanıcıyla prototip testi gerçekleştirildi; 3,7/5 ortalama"],
    ["🔁 Regresyon Testi", "Her değişiklik sonrası otomatik test paketi devreye giriyor"],
  ];
  tests.forEach(([type, desc], i) => {
    const y = 1.55 + i * 0.75;
    sl.addShape(pres.shapes.RECTANGLE, { x: 0.35, y, w: 4.55, h: 0.62, fill: { color: WHITE }, line: { color: "E5E7EB", width: 0.5 } });
    sl.addText(type, { x: 0.5, y: y + 0.06, w: 4.2, h: 0.24, fontSize: 10, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
    sl.addText(desc, { x: 0.5, y: y + 0.32, w: 4.2, h: 0.24, fontSize: 9, color: GRAY, fontFace: "Arial", margin: 0 });
  });

  // Bakım türleri
  sl.addText("Yazılım Bakım Türleri", { x: 5.1, y: 1.1, w: 4.5, h: 0.35, fontSize: 13, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
  const bakim = [
    ["İyileştirme Bakımı", "%65", "YZ algoritması + yeni özellikler", GREEN],
    ["Uyarlama Bakımı", "%18", "Yeni iOS/Android sürümleri, KVKK", AMBER],
    ["Düzeltici Bakım", "%17", "Hata raporlarından gelen düzeltmeler", RED],
  ];
  bakim.forEach(([type, pct, desc, color], i) => {
    const y = 1.55 + i * 1.28;
    sl.addShape(pres.shapes.RECTANGLE, { x: 5.1, y, w: 4.55, h: 1.12, fill: { color: WHITE }, line: { color: "E5E7EB", width: 0.5 } });
    sl.addShape(pres.shapes.RECTANGLE, { x: 5.1, y, w: 0.07, h: 1.12, fill: { color } });
    sl.addText(type, { x: 5.25, y: y + 0.1, w: 2.8, h: 0.28, fontSize: 12, bold: true, color: DARK, fontFace: "Arial", margin: 0 });
    sl.addText(pct, { x: 8.8, y: y + 0.08, w: 0.75, h: 0.35, fontSize: 24, bold: true, color, align: "right", fontFace: "Arial", margin: 0 });
    sl.addText(desc, { x: 5.25, y: y + 0.48, w: 4.2, h: 0.45, fontSize: 10, color: GRAY, fontFace: "Arial", margin: 0 });
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 10 — SWOT
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, LIGHT);
  titleBox(sl, "SWOT Analizi", "SkillUp'in stratejik konumlandırması");

  const quadrants = [
    ["GÜÇLÜ YÖNLER", "065F46", "D1FAE5", 0.1, 1.05, [
      "Türkçe içerik + mikro ders + YZ öneri kombinasyonu",
      "LinkedIn sertifika entegrasyonu — iş dünyası değeri",
      "Mobil öncelikli; hedef kitlenin %78'i mobil kullanıcı",
      "Kullanıcı testiyle doğrulanmış ürün-pazar uyumu",
    ]],
    ["ZAYIF YÖNLER", "991B1B", "FEE2E2", 5.05, 1.05, [
      "Sıfır marka bilinirliği; yüksek pazarlama maliyeti",
      "İçerik üretimi operasyonel maliyet ve eğitmen yönetimi",
      "Video CDN + YZ API maliyeti ölçekle artacak",
      "Küçük kurucu ekip; insan kaynağı riski",
    ]],
    ["FIRSATLAR", "1D4ED8", "DBEAFE", 0.1, 3.35, [
      "EdTech pazarı %18 büyüyor — 1,2 Mrd USD (2025)",
      "Mezun işsizliği %24 — beceri eğitimine talep artıyor",
      "KOSGEB + TÜBİTAK girişimcilik teşvikleri",
      "Kurumsal eğitim bütçeleri dijitale kayıyor (B2B)",
    ]],
    ["TEHDİTLER", "92400E", "FEF3C7", 5.05, 3.35, [
      "Udemy/Coursera'nın Türkiye odaklı yatırımları",
      "BTK Akademi'nin tamamen ücretsiz içeriği",
      "ChatGPT gibi YZ araçlarının öğrenme modelini değiştirmesi",
      "KVKK uyumu ve güvenlik maliyetleri",
    ]],
  ];

  quadrants.forEach(([title, titleColor, bg, x, y, items]) => {
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.85, h: 2.12, fill: { color: bg }, line: { color: titleColor, width: 0.8 } });
    sl.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.85, h: 0.38, fill: { color: titleColor } });
    sl.addText(title, { x: x + 0.12, y: y + 0.05, w: 4.6, h: 0.28, fontSize: 11, bold: true, color: WHITE, fontFace: "Arial", margin: 0 });
    items.forEach((item, i) => {
      sl.addText(`• ${item}`, {
        x: x + 0.15, y: y + 0.48 + i * 0.4, w: 4.5, h: 0.35,
        fontSize: 10, color: DARK, fontFace: "Arial", margin: 0
      });
    });
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 11 — EKONOMİK FİZİBİLİTE
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  bgRect(sl, DARK);

  sl.addText("Ekonomik Fizibilite", {
    x: 0.5, y: 0.3, w: 9, h: 0.6, fontSize: 28, bold: true, color: WHITE, fontFace: "Arial", margin: 0
  });
  sl.addText("Gelir modeli, maliyet kestirimi ve 3 yıllık finansal projeksiyon", {
    x: 0.5, y: 0.95, w: 9, h: 0.3, fontSize: 12, color: GRAY, fontFace: "Arial", margin: 0
  });

  // Büyük rakamlar
  const bigStats = [
    ["375.000 TL", "MVP Geliştirme Maliyeti (6 ay)"],
    ["13,8 M TL", "Yıl 1 Gelir Hedefi"],
    ["8 Ay", "Geri Ödeme Süresi"],
    ["%54", "Yıl 3 EBITDA Marjı"],
  ];
  bigStats.forEach(([num, label], i) => {
    const x = 0.35 + i * 2.38;
    sl.addShape(pres.shapes.RECTANGLE, { x, y: 1.45, w: 2.15, h: 1.4, fill: { color: i === 0 ? "1E3A5F" : i === 1 ? "14532D" : i === 2 ? "1E1B4B" : "7C2D12" }, line: { color: i === 0 ? CYAN : GREEN, width: 1.5 } });
    sl.addText(num, { x, y: 1.58, w: 2.15, h: 0.65, fontSize: 24, bold: true, color: i === 1 ? GREEN : CYAN, align: "center", fontFace: "Arial", margin: 0 });
    sl.addText(label, { x: x + 0.1, y: 2.25, w: 1.95, h: 0.45, fontSize: 10, color: "94A3B8", align: "center", fontFace: "Arial", margin: 0 });
  });

  // Gelir modeli
  sl.addText("Gelir Kaynakları", { x: 0.35, y: 3.05, w: 9, h: 0.35, fontSize: 13, bold: true, color: WHITE, fontFace: "Arial", margin: 0 });
  const revenues = [
    ["Bireysel Premium (99 TL/ay)", "9.504.000 TL", 69],
    ["Yıllık Abonelik (799 TL)", "2.397.000 TL", 17],
    ["Kurumsal Lisans", "1.176.000 TL", 8],
    ["Sertifika Sınavı", "745.000 TL", 5],
  ];
  revenues.forEach(([label, amount, pct], i) => {
    const y = 3.5 + i * 0.47;
    sl.addText(label, { x: 0.35, y, w: 3.2, h: 0.35, fontSize: 10, color: "CBD5E1", fontFace: "Arial", margin: 0 });
    sl.addShape(pres.shapes.RECTANGLE, { x: 3.6, y: y + 0.06, w: (pct / 100) * 4.5, h: 0.22, fill: { color: INDIGO } });
    sl.addShape(pres.shapes.RECTANGLE, { x: 3.6, y: y + 0.06, w: 4.5, h: 0.22, fill: { color: "00000000" }, line: { color: "334155", width: 0.5 } });
    sl.addText(amount, { x: 8.15, y, w: 1.5, h: 0.35, fontSize: 9, bold: true, color: GREEN, align: "right", fontFace: "Arial", margin: 0 });
  });
}

// ════════════════════════════════════════════════════════
// SLAYT 12 — SONUÇ
// ════════════════════════════════════════════════════════
{
  const sl = pres.addSlide();
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 5.625, fill: { color: INDIGO } });
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 4.0, h: 5.625, fill: { color: INDIGO_D } });

  sl.addText("Sonuç", { x: 0.4, y: 0.4, w: 3.2, h: 0.6, fontSize: 36, bold: true, color: WHITE, fontFace: "Arial", margin: 0 });
  sl.addText("ve Öneriler", { x: 0.4, y: 1.05, w: 3.2, h: 0.5, fontSize: 22, color: CYAN, fontFace: "Arial", margin: 0 });

  const decisions = [
    ["Teknik", "FİZİBİL", "MVP 6 ayda teslim edilebilir"],
    ["Ekonomik", "FİZİBİL", "8 ayda başabaşeven noktası"],
    ["Pazar", "FİZİBİL", "Yerli rakip açığı doğrulandı"],
    ["Operasyonel", "FİZİBİL", "Küçük ekip + metodoloji uyumu"],
  ];
  decisions.forEach(([dim, verdict, note], i) => {
    const y = 2.0 + i * 0.82;
    sl.addText(`✓  ${dim}`, { x: 0.4, y, w: 3.2, h: 0.3, fontSize: 12, color: "C7D2FE", fontFace: "Arial", margin: 0 });
    sl.addText(verdict, { x: 0.4, y: y + 0.32, w: 1.5, h: 0.28, fontSize: 11, bold: true, color: CYAN, fontFace: "Arial", margin: 0 });
    sl.addText(note, { x: 1.95, y: y + 0.32, w: 1.8, h: 0.28, fontSize: 10, color: "94A3B8", fontFace: "Arial", margin: 0 });
  });

  sl.addText("Öneriler", { x: 4.3, y: 0.4, w: 5.4, h: 0.45, fontSize: 20, bold: true, color: WHITE, fontFace: "Arial", margin: 0 });
  const recs = [
    "🎯  MVP kapsamını 5 özellikle sınırlı tut — odaklanma kazandırır",
    "🏛  Üniversite iş birlikleriyle organik büyüme başlat",
    "🏅  LinkedIn entegrasyonuna yüksek öncelik ver — test doğruladı",
    "🤝  6 ayda 3 işverenle sertifika ortaklık anlaşması imzala",
    "🔒  KVKK uyumunu gün 1'de inşa et, sonradan ekleme",
    "📊  Kullanıcı testi bulgularını sürekli ürüne yansıt",
  ];
  recs.forEach((rec, i) => {
    sl.addShape(pres.shapes.RECTANGLE, { x: 4.3, y: 1.0 + i * 0.73, w: 5.4, h: 0.6, fill: { color: "3730A3" }, line: { color: "4338CA", width: 0.5 } });
    sl.addText(rec, { x: 4.45, y: 1.04 + i * 0.73, w: 5.15, h: 0.52, fontSize: 11, color: WHITE, fontFace: "Arial", margin: 0 });
  });

  // Alt
  sl.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.2, w: 10, h: 0.425, fill: { color: CYAN } });
  sl.addText("SkillUp — Fizibilite Raporu  |  Nazife Fidanol  |  Nişantaşı Üniversitesi  |  Mayıs 2026", {
    x: 0.3, y: 5.22, w: 9.4, h: 0.38, fontSize: 11, color: DARK, bold: true, fontFace: "Arial", margin: 0
  });
}

pres.writeFile({ fileName: "/Users/nazifefidanol/Desktop/SkillUp Demo/SkillUp_Sunum_NazifeFidanol.pptx" })
  .then(() => console.log("✓ Sunum oluşturuldu: SkillUp_Sunum_NazifeFidanol.pptx"))
  .catch(err => console.error("Hata:", err.message));
