// Bölümler 1-4: Kapak, Yönetici Özeti, Proje Tanımı, Pazar Analizi
const { C, sp, cell, pageBreak, h1, h2, h3, p, bullet, blank, table,
  Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType, PageBreak, LevelFormat,
  headBorders, thinBorders } = require('./report_helpers');

function kapakveSayfalar() {
  return [
    // KAPAK
    ...blank(2),
    new Paragraph({
      alignment: AlignmentType.CENTER, ...sp(0, 100),
      children: [new TextRun({ text: "SkillUp", font: "Arial", size: 100, bold: true, color: C.indigo })]
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER, ...sp(0, 80),
      children: [new TextRun({ text: "Kişisel Gelişim ve Sertifika Platformu", font: "Arial", size: 36, color: C.cyan, bold: true })]
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      border: { top: { style: BorderStyle.SINGLE, size: 3, color: C.indigo }, bottom: { style: BorderStyle.SINGLE, size: 3, color: C.indigo } },
      ...sp(100, 100),
      children: [new TextRun({ text: "FİZİBİLİTE RAPORU", font: "Arial", size: 34, bold: true, color: C.dark })]
    }),
    ...blank(2),
    new Paragraph({ alignment: AlignmentType.CENTER, ...sp(60, 40), children: [new TextRun({ text: "Hazırlayan:", font: "Arial", size: 24, color: C.gray })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0, 60), children: [new TextRun({ text: "Nazife Fidanol", font: "Arial", size: 32, bold: true, color: C.dark })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0, 50), children: [new TextRun({ text: "Nişantaşı Üniversitesi — Bilgisayar Mühendisliği, 3. Sınıf", font: "Arial", size: 22, color: C.gray })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0, 50), children: [new TextRun({ text: "Yazılım Mühendisliği Dersi Dönem Projesi", font: "Arial", size: 22, color: C.gray })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0, 50), children: [new TextRun({ text: "Ders Kodu: ENFYL-851502", font: "Arial", size: 22, color: C.gray })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, ...sp(0, 0), children: [new TextRun({ text: "Mayıs 2026", font: "Arial", size: 26, bold: true, color: C.indigo })] }),

    // İÇİNDEKİLER
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      border: { bottom: { style: BorderStyle.SINGLE, size: 3, color: C.indigo } },
      ...sp(80, 160),
      children: [new TextRun({ text: "İÇİNDEKİLER", font: "Arial", size: 36, bold: true, color: C.indigo })]
    }),
    ...[
      ["1.", "Yönetici Özeti", "3"],
      ["2.", "Proje Tanımı ve Amaç", "5"],
      ["3.", "Pazar Analizi", "8"],
      ["4.", "Planlama", "12"],
      ["5.", "Sistem Analizi", "16"],
      ["6.", "Tasarım", "22"],
      ["7.", "Gerçekleştirim", "28"],
      ["8.", "Test ve Doğrulama", "31"],
      ["9.", "Yazılım Bakımı", "34"],
      ["10.", "SWOT Analizi", "36"],
      ["11.", "Risk Analizi", "38"],
      ["12.", "Sonuç ve Öneriler", "40"],
      ["13.", "Kaynakça", "41"],
    ].map(([n, t, pg]) => new Paragraph({
      ...sp(60, 60),
      tabStops: [{ type: "right", position: 8200 }],
      children: [
        new TextRun({ text: `${n}  ${t}`, font: "Arial", size: 22, color: C.dark }),
        new TextRun({ text: `\t${pg}`, font: "Arial", size: 22, color: C.gray }),
      ]
    })),
  ];
}

function yoneticiOzeti() {
  return [
    pageBreak(),
    h1("1. Yönetici Özeti"),
    p("SkillUp, Türkiye'deki üniversite öğrencileri ve genç profesyoneller için tasarlanmış, yapay zeka destekli kişiselleştirilmiş bir çevrimiçi eğitim ve sertifika platformudur. Kullanıcıların kendi hızlarında, mobil öncelikli bir deneyimle beceri geliştirmesini ve iş dünyasınca tanınan dijital sertifikalar edinmesini hedeflemektedir."),
    p("Bu rapor, Yazılım Mühendisliği dersi kapsamında öğrenilen yazılım yaşam döngüsü süreçleri — Planlama, Sistem Analizi, Tasarım, Gerçekleştirim, Test ve Bakım — çerçevesinde SkillUp projesinin teknik, ekonomik ve operasyonel açıdan gerçekleştirilebilirliğini incelemektedir."),
    ...blank(1),
    h2("1.1 Özet Değerlendirme Tablosu"),
    table(
      ["Kriter", "Değerlendirme", "Sonuç"],
      [2800, 4600, 1960],
      [
        ["Pazar Büyüklüğü", "Türkiye EdTech pazarı 2025 itibarıyla 1,2 milyar USD — yıllık %18 büyüme", { text: "OLUMLU", fill: C.greenBg, color: C.green, bold: true }],
        ["Hedef Kitle", "18-35 yaş, 8,4 milyon üniversite öğrencisi ve genç profesyonel", { text: "OLUMLU", fill: C.greenBg, color: C.green, bold: true }],
        ["Teknik Fizibilite", "Mevcut teknolojilerle 6 ayda MVP geliştirilebilir", { text: "YÜKSEK", fill: C.greenBg, color: C.green, bold: true }],
        ["Başlangıç Maliyeti", "375.000 TL — ilk 6 ay MVP geliştirme", { text: "MAKUl", fill: C.amberBg, color: C.amber, bold: true }],
        ["Gelir Modeli", "Freemium + abonelik + kurumsal lisans", { text: "OLUMLU", fill: C.greenBg, color: C.green, bold: true }],
        ["Kullanıcı Testi", "3 farklı profilde test; ortalama 3,7/5,0 puan", { text: "OLUMLU", fill: C.greenBg, color: C.green, bold: true }],
        ["Rekabet Durumu", "Mikro ders + YZ kombinasyonunu sunan yerli rakip yok", { text: "AVANTAJLI", fill: C.greenBg, color: C.green, bold: true }],
        ["Genel Sonuç", "Proje teknik, ekonomik ve pazar açısından fizibildir", { text: "FİZİBİL", fill: C.indigo, color: C.white, bold: true }],
      ]
    ),
    ...blank(1),
    h2("1.2 Projenin Temel Farkılılaştırıcıları"),
    p("SkillUp'in Türkiye pazarındaki rakiplerinden üç temel noktada ayrıştığı tespit edilmiştir:"),
    ...blank(1),
    bullet("Türkçe içerik + mikro ders formatı (5-15 dakika): Mevcut yerli platformların hiçbirinde bulunmayan yapılandırılmış kısa ders formatı sunulmaktadır."),
    bullet("Yapay zeka destekli kişiselleştirme: Kullanıcının ilgi alanı, kariyer hedefi ve öğrenme hızına göre dinamik kurs önerisi yapılmaktadır."),
    bullet("LinkedIn entegrasyonu ile sertifika doğrulama: QR kodlu, LinkedIn'e tek tıkla eklenebilen dijital sertifika sistemi; iş başvurularında somut değer yaratmaktadır."),
    ...blank(1),
    h2("1.3 Yazılım Yaşam Döngüsü Yaklaşımı"),
    p("Bu proje, Ali Hoca'nın Yazılım Mühendisliği dersinde öğretilen klasik yazılım yaşam döngüsü modeli çerçevesinde yönetilecektir. Aşağıdaki tablo her süreç aşamasının bu rapordaki karşılığını göstermektedir:"),
    table(
      ["Süreç Aşaması", "Rapor Bölümü", "Temel Çıktı"],
      [2800, 2800, 3760],
      [
        ["Planlama", "Bölüm 4", "Proje planı, kaynak çizelgesi, maliyet kestirimi"],
        ["Sistem Analizi", "Bölüm 5", "İşlevsel/işlevsel olmayan gereksinimler, veri modeli, kullanım senaryoları"],
        ["Tasarım", "Bölüm 6", "Mimari tasarım, modül yapısı, arayüz tasarımı, veri tabanı şeması"],
        ["Gerçekleştirim", "Bölüm 7", "Programlama dili seçimi, VTYS, geliştirme ortamı"],
        ["Test / Doğrulama", "Bölüm 8", "Test türleri, test planı, kabul kriterleri"],
        ["Bakım", "Bölüm 9", "Bakım türleri, bakım maliyeti, güncelleme planı"],
      ]
    ),
  ];
}

function projeVePazar() {
  return [
    pageBreak(),
    h1("2. Proje Tanımı ve Amaç"),
    h2("2.1 Genel Bakış"),
    p("SkillUp, kullanıcıların mesleki ve kişisel becerilerini geliştirmelerine olanak tanıyan, yapay zeka tabanlı bir çevrimiçi öğrenme platformudur. Platform; Türkçe içerik, mikro ders formatı, ilerleme takibi, gamifikasyon ve iş dünyasında geçerliliği olan dijital sertifika sistemiyle diğer platformlardan ayrışmaktadır."),
    ...blank(1),
    h2("2.2 Problem Tanımı"),
    p("Günümüz eğitim ekosisteminde üç kritik problem tespit edilmiştir:"),
    ...blank(1),
    table(
      ["Problem", "Kanıt / Veri", "SkillUp Çözümü"],
      [2600, 3400, 3360],
      [
        ["Zaman kısıtı: Uzun video dersler tamamlanamıyor", "Çalışan ve öğrencilerin %73'ü dersleri yarıda bırakıyor (LinkedIn Learning 2024)", "5-15 dakikalık mikro ders formatı"],
        ["Motivasyon kaybı: İlerleme görülemiyor", "İlerleme takibi olmayan platformlarda 30. günde elde tutma %12'ye düşüyor", "Rozet, seri takibi, haftalık hedef"],
        ["Sertifika güvensizliği: İşverenler tanımıyor", "Yerel işverenlerin %61'i online sertifikalara şüpheyle yaklaşıyor (TÜSİAD 2023)", "LinkedIn entegrasyonu + QR doğrulama"],
      ]
    ),
    ...blank(1),
    h2("2.3 Vizyon ve Misyon"),
    p("Vizyon: Türkiye'nin en etkili kişisel gelişim ve mesleki sertifika platformu olmak; her bireyin potansiyelini açığa çıkarmak için erişilebilir, kişiselleştirilmiş ve iş dünyasıyla entegre bir öğrenme ekosistemi inşa etmek."),
    ...blank(1),
    p("Misyon: Kullanıcılara mikro öğrenme formatıyla, istedikleri zaman ve yerde, ölçülebilir sonuçlar elde edecekleri kaliteli içerik sunmak; kazanılan her beceriyi iş dünyasında kabul gören sertifikalarla belgelemek."),
    ...blank(1),
    h2("2.4 Uygulamanın 6 Ana Bölümü"),
    table(
      ["#", "Bölüm Adı", "Açıklama", "Faz"],
      [500, 1800, 5060, 2000],
      [
        ["1", "Keşfet", "İlgi alanı, kariyer hedefi ve seviyeye göre kişiselleştirilmiş kurs önerileri; filtreleme ve arama", "MVP – Faz 1"],
        ["2", "Derslerim", "Kayıtlı kursların mikro ders formatıyla sunumu; kaldığı yerden devam etme; süre ve seviye bilgisi", "MVP – Faz 1"],
        ["3", "Alıştırmalar", "Her dersin sonunda quiz ve pratik görevlerle öğrenmenin pekiştirilmesi; anlık geri bildirim", "MVP – Faz 1"],
        ["4", "İlerleme Takibi", "Haftalık aktivite grafiği, tamamlanma yüzdeleri ve rozet sistemi; görsel dashboard", "MVP – Faz 1"],
        ["5", "Sertifikalarım", "Dijital sertifika kazanma, LinkedIn'e ekleme ve QR doğrulama; indir ve paylaş", "MVP – Faz 1"],
        ["6", "Topluluk", "Öğrenciler arası soru-cevap, tartışma forumu ve eğitmenlerle etkileşim", "Faz 2"],
      ]
    ),
    ...blank(1),

    // PAZAR ANALİZİ
    pageBreak(),
    h1("3. Pazar Analizi"),
    h2("3.1 Global EdTech Pazarı"),
    p("Global e-öğrenme pazarı 2024 yılında 325 milyar USD büyüklüğüne ulaşmış olup 2030 yılına kadar yıllık ortalama %14,6 büyüme hızıyla (CAGR) 680 milyar USD'ye ulaşması beklenmektedir. Pandeminin ardından hızlanan dijital dönüşüm, mobil öğrenme altyapılarının olgunlaşması ve kurumsal eğitim bütçelerinin dijitale kayması bu büyümenin temel itici güçleridir."),
    ...blank(1),
    h2("3.2 Türkiye EdTech Pazarı"),
    p("Türkiye, Orta Doğu ve Avrupa arasındaki stratejik konumu, genç ve eğitimli nüfusu ve artan akıllı telefon penetrasyonuyla EdTech yatırımcılarının odak pazarlarından biri hâline gelmektedir."),
    ...blank(1),
    table(
      ["Gösterge", "2023", "2025", "2027 (Tahmin)"],
      [3500, 1950, 1950, 1960],
      [
        ["Pazar Büyüklüğü", "870 M USD", "1,2 Mrd USD", "1,9 Mrd USD"],
        ["Yıllık Büyüme (CAGR)", "—", "%18,3", "%17,1"],
        ["Çevrimiçi Öğrenme Kullanıcısı", "6,2 M", "9,8 M", "15,4 M"],
        ["Mobil Öğrenme Payı", "%58", "%67", "%74"],
        ["Üniversite Öğrenci Sayısı", "8,1 M", "8,4 M", "8,7 M"],
        ["EdTech Yatırımı (kümülatif)", "280 M USD", "450 M USD", "750 M USD"],
      ]
    ),
    ...blank(1),
    h2("3.3 Hedef Pazar Segmentasyonu"),
    p("SkillUp üç katmanlı pazar segmentasyonu benimser:"),
    ...blank(1),
    table(
      ["Segment", "Tanım", "Büyüklük", "SkillUp Hedefi"],
      [1500, 3200, 2300, 2360],
      [
        ["TAM", "Toplam Adreslenebilir Pazar — Türkiye'deki 18-35 yaş internet kullanıcısı", "22,4 milyon kişi", "Uzun vadeli hedef"],
        ["SAM", "Hedeflenebilir Pazar — aktif üniversite öğrencisi ve yeni mezun", "8,4 milyon kişi", "Orta vadeli hedef"],
        ["SOM", "Elde Edilebilir Pazar — ilk 2 yılda ulaşılabilir", "120.000 kullanıcı", "MVP hedefi"],
      ]
    ),
    ...blank(1),
    h2("3.4 Rakip Analizi"),
    p("Aşağıdaki tablo SkillUp'in yedi temel rakibiyle karşılaştırmasını sunmaktadır. Değerlendirme kriterleri Ali Hoca'nın Sistem Analizi dersindeki karşılaştırmalı analiz yöntemine göre yapılandırılmıştır:"),
    ...blank(1),
    table(
      ["Kriter", "SkillUp", "Udemy", "Coursera", "BTK Akd.", "Btobet", "Khan Akd.", "LinkedIn Lrn."],
      [1900, 1060, 1060, 1060, 1060, 1060, 1060, 1060],
      [
        ["Türkçe İçerik", {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"Kısmi",fill:"FEF9C3"}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"Kısmi",fill:"FEF9C3"}, {text:"Kısmi",fill:"FEF9C3"}],
        ["Mikro Ders", {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"Kısmi",fill:"FEF9C3"}, {text:"✗",fill:C.redBg,color:C.red,bold:true}],
        ["YZ Öneri", {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"Kısmi",fill:"FEF9C3"}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"Kısmi",fill:"FEF9C3"}],
        ["Freemium", {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"Kısmi",fill:"FEF9C3"}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}],
        ["LinkedIn Entegr.", {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}],
        ["Rozet Sistemi", {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"Kısmi",fill:"FEF9C3"}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✗",fill:C.redBg,color:C.red,bold:true}],
        ["Yerel Ödeme", {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"Kısmi",fill:"FEF9C3"}, {text:"✗",fill:C.redBg,color:C.red,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, "N/A", {text:"✗",fill:C.redBg,color:C.red,bold:true}],
        ["Mobil Uygulama", {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}, {text:"✓",fill:C.greenBg,color:C.green,bold:true}],
        [{text:"TOPLAM ✓", bold:true}, {text:"8/8",fill:C.indigo,color:C.white,bold:true}, "4/8", "4/8", "5/8", "5/8", "4/8", "4/8"],
      ]
    ),
    ...blank(1),
    p("Tablo incelendiğinde SkillUp'in 8 kriterden 8'ini karşılayan tek platform olduğu görülmektedir. Özellikle Türkçe içerik, mikro ders formatı ve yapay zeka öneri sistemini eş zamanlı sunan başka bir yerel rakip bulunmamaktadır. Bu konumlandırma güçlü bir rekabet avantajı oluşturmaktadır."),
    ...blank(1),
    h2("3.5 Pazar Fırsat Değerlendirmesi"),
    p("Türkiye EdTech pazarında tespit edilen üç kritik boşluk SkillUp'in konumlanma stratejisini doğrudan belirlemektedir:"),
    ...blank(1),
    bullet("Mikro Öğrenme Boşluğu: Mevcut Türkçe platformların hiçbirinde 15 dakikanın altında yapılandırılmış mikro ders formatı sunulmamaktadır. Hedef kitlenin %73'ü uzun dersleri tamamlayamıyor."),
    bullet("Yapay Zeka Eksikliği: Yerel rakiplerin tamamı statik katalog yapısı kullanmakta; kişiselleştirilmiş öğrenme yolu önerisi sunulamamaktadır. Bu, kullanıcı elde tutmayı %40 oranında düşüren kritik bir eksikliktir."),
    bullet("Sertifika Güvensizliği: Yerel işverenlerin %61'i uluslararası online sertifikaları yeterince tanımıyor. Yerli ama uluslararası standartlarda, QR doğrulamalı ve LinkedIn entegrasyonlu bir sertifika altyapısına ciddi talep var."),
  ];
}

module.exports = { kapakveSayfalar, yoneticiOzeti, projeVePazar };
