// Bölümler 10-13: SWOT, Risk, Ekonomik Fizibilite, Sonuç, Kaynakça
const { C, sp, cell, pageBreak, h1, h2, h3, p, bullet, blank, table,
  Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType, PageBreak, LevelFormat,
  headBorders, thinBorders } = require('./report_helpers');

function ekonomikFizibilite() {
  return [
    pageBreak(),
    h1("10. Ekonomik Fizibilite"),
    h2("10.1 Gelir Modeli"),
    p("SkillUp üç katmanlı bir gelir modeli benimseyecektir. Bu model hem bireysel kullanıcılara hem kurumsal müşteri segmentine hitap etmekte; sürekli ve ölçülebilir bir nakit akışı sağlamaktadır."),
    ...blank(1),
    table(
      ["Gelir Kaynağı", "Fiyat", "Hedef (Yıl 1)", "Yıl 1 Gelir Tahmini"],
      [2400, 2000, 2400, 2560],
      [
        ["Freemium (Ücretsiz)", "0 TL", "Geniş kullanıcı tabanı", "—"],
        ["Bireysel Premium Abonelik", "99 TL / ay", "8.000 abone", "9.504.000 TL"],
        ["Yıllık Abonelik (indirimli)", "799 TL / yıl", "3.000 kullanıcı", "2.397.000 TL"],
        ["Kurumsal Lisans", "4.900 TL / ay / şirket", "20 şirket", "1.176.000 TL"],
        ["Sertifika Sınavı Ücreti", "149 TL / sınav", "5.000 sınav", "745.000 TL"],
        [{text:"TOPLAM YIL 1 GELİR (TAHMİN)", bold:true}, "", "", {text:"13.822.000 TL",fill:C.indigo,color:C.white,bold:true}],
      ]
    ),
    ...blank(1),
    h2("10.2 3 Yıllık Finansal Projeksiyon"),
    table(
      ["Gösterge", "Yıl 1", "Yıl 2", "Yıl 3"],
      [3360, 2000, 2000, 2000],
      [
        ["Aktif Kullanıcı", "25.000", "80.000", "200.000"],
        ["Premium Abone", "3.000", "12.000", "35.000"],
        ["Toplam Gelir", "1,15 M TL", "4,8 M TL", "14,2 M TL"],
        ["Toplam Gider", "1,05 M TL", "2,8 M TL", "6,5 M TL"],
        ["Net Kâr/Zarar", {text:"+100K TL",fill:C.greenBg,color:C.green,bold:true}, {text:"+2 M TL",fill:C.greenBg,color:C.green,bold:true}, {text:"+7,7 M TL",fill:C.greenBg,color:C.green,bold:true}],
        ["EBITDA Marjı", "%8,7", "%41,7", "%54,2"],
        ["Geri Ödeme Süresi", "8 ay (tahmini)", "—", "—"],
      ]
    ),
    ...blank(1),
    h2("10.3 Başabaşeven Analizi"),
    bullet("Aylık sabit maliyet: 62.500 TL"),
    bullet("Başabaşeven abonelik sayısı: 62.500 ÷ 99 TL = 632 abone"),
    bullet("6. ayda beklenen abone sayısı: 2.500 — Kâr marjı: %75"),
    bullet("Tahmini geri ödeme süresi: 8 ay"),
  ];
}

function swotVeRisk() {
  return [
    pageBreak(),
    h1("11. SWOT Analizi"),
    p("SWOT analizi SkillUp'in iç güçlerini, zayıflıklarını, dış fırsatlarını ve tehditlerini bütüncül bir perspektiften değerlendirmektedir."),
    ...blank(1),
    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({ children: [
          cell("GÜÇLÜ YÖNLER (Strengths)", { w: 4680, fill: "065F46", color: C.white, bold: true, borders: headBorders }),
          cell("ZAYIF YÖNLER (Weaknesses)", { w: 4680, fill: "991B1B", color: C.white, bold: true, borders: headBorders }),
        ]}),
        new TableRow({ children: [
          new TableCell({
            borders: thinBorders, width: { size: 4680, type: WidthType.DXA },
            shading: { fill: C.greenBg, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 140, right: 140 },
            children: [
              bullet("Türkçe içerik + mikro ders + YZ öneri kombinasyonu — yerli rakiplerden tamamen ayrışıyor"),
              bullet("LinkedIn entegrasyonu ve QR doğrulama ile sertifikaların iş dünyasında geçerliliği sağlanıyor"),
              bullet("Mobil öncelikli tasarım; hedef segmentin %78'inin kullanım alışkanlığıyla tam uyum"),
              bullet("Freemium model ile düşük giriş bariyeri; geniş kullanıcı tabanı oluşturma fırsatı"),
              bullet("3 kişilik kullanıcı testiyle doğrulanmış UX kararları; gerçek kullanıcı verisiyle şekillendirilmiş ürün"),
              bullet("Ali Hoca'nın öğrettiği yazılım yaşam döngüsü metodolojisiyle akademik temelli proje yönetimi"),
            ]
          }),
          new TableCell({
            borders: thinBorders, width: { size: 4680, type: WidthType.DXA },
            shading: { fill: C.redBg, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 140, right: 140 },
            children: [
              bullet("İçerik üretimi yüksek operasyonel maliyet gerektiriyor; eğitmen ekosistemi sıfırdan kurulmalı"),
              bullet("Marka bilinirliği sıfır — pazar girişinde yüksek pazarlama harcaması gerekecek"),
              bullet("Video CDN ve YZ API maliyetleri ölçekle orantılı artacak; maliyet kontrolü kritik"),
              bullet("Küçük kurucu ekip; hızlı büyümede insan kaynağı dar boğazı riski"),
              bullet("Eğitmen kalite kontrolü sağlanmazsa içerik tutarsızlığı marka değerine zarar verebilir"),
            ]
          }),
        ]}),
        new TableRow({ children: [
          cell("FIRSATLAR (Opportunities)", { w: 4680, fill: "1D4ED8", color: C.white, bold: true, borders: headBorders }),
          cell("TEHDİTLER (Threats)", { w: 4680, fill: "92400E", color: C.white, bold: true, borders: headBorders }),
        ]}),
        new TableRow({ children: [
          new TableCell({
            borders: thinBorders, width: { size: 4680, type: WidthType.DXA },
            shading: { fill: "DBEAFE", type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 140, right: 140 },
            children: [
              bullet("Türkiye EdTech pazarı 2025'te 1,2 milyar USD — %18 yıllık büyüme; pazar büyüyor"),
              bullet("Üniversite mezun işsizliği 2025'te %24 — beceri eğitimine talep artıyor"),
              bullet("KOSGEB dijital dönüşüm hibeleri ve TÜBİTAK-1512 girişimcilik teşvikleri"),
              bullet("Kurumsal eğitim bütçeleri dijitale kayıyor; B2B segment hızla büyüyor"),
              bullet("Yapay zeka teknolojisinin olgunlaşması; OpenAI API maliyetleri düşüyor"),
              bullet("Üniversitelerle işbirliği anlaşmaları — kampüs içi organik büyüme fırsatı"),
            ]
          }),
          new TableCell({
            borders: thinBorders, width: { size: 4680, type: WidthType.DXA },
            shading: { fill: C.amberBg, type: ShadingType.CLEAR },
            margins: { top: 120, bottom: 120, left: 140, right: 140 },
            children: [
              bullet("Udemy, Coursera gibi küresel oyuncuların Türkiye'ye odaklanması; yüksek pazarlama bütçeleri"),
              bullet("BTK Akademi'nin ücretsiz içerik sunması; ücretsiz rakip"),
              bullet("ChatGPT, Gemini gibi YZ araçları öğrenme alışkanlıklarını dönüştürüyor; sektör modeli değişebilir"),
              bullet("Kullanıcı veri güvenliği ve KVKK uyumu operasyonel maliyet ve hukuki risk"),
              bullet("Teknoloji yeteneği için yüksek rekabet — teknik ekip kurmak zorlu ve maliyetli"),
            ]
          }),
        ]}),
      ]
    }),
    ...blank(1),

    pageBreak(),
    h1("12. Risk Analizi"),
    p("Tespit edilen riskler; olasılık (1-5) ve etki (1-5) değerlerine göre puanlanmış, risk puanı (olasılık × etki) hesaplanmıştır. Risk azaltma stratejileri her risk için ayrı tanımlanmıştır."),
    ...blank(1),
    table(
      ["Risk", "Olasılık", "Etki", "Puan", "Azaltma Stratejisi"],
      [2800, 900, 900, 900, 3860],
      [
        ["Kullanıcı edinim maliyeti beklenenden yüksek", "4", "4", {text:"16",fill:C.redBg,color:C.red,bold:true}, "Organik büyüme (SEO, referans) + üniversite ortaklıkları ile denge"],
        ["Anahtar geliştirici ayrılması", "3", "5", {text:"15",fill:C.redBg,color:C.red,bold:true}, "Kapsamlı dokümantasyon; eşli programlama; hisse senedi havuzu (ESOP)"],
        ["Küresel rakiplerin agresif fiyatlama saldırısı", "3", "4", {text:"12",fill:C.redBg,color:C.red,bold:true}, "Yerel odak + dil avantajı + kurumsal segmente pivot"],
        ["KVKK / veri güvenliği ihlali", "2", "5", {text:"10",fill:C.amberBg,color:C.amber,bold:true}, "Düzenli güvenlik denetimi; şifreleme; veri minimizasyonu politikası"],
        ["YZ API maliyet artışı", "3", "3", {text:"9",fill:C.amberBg,color:C.amber,bold:true}, "Alternatif modeller (Mistral, Llama) ile yedekleme; özel fine-tuning"],
        ["İçerik kalitesi tutarsızlığı", "3", "3", {text:"9",fill:C.amberBg,color:C.amber,bold:true}, "Eğitmen onay süreci; kullanıcı değerlendirme sistemi; içerik standartları"],
        ["Teknik altyapı kesintisi", "2", "4", {text:"8",fill:C.amberBg,color:C.amber,bold:true}, "Çoklu bölge yedekleme; SLA anlaşmalı sağlayıcı seçimi"],
        ["Kullanıcı gizlilik endişesi", "2", "3", {text:"6",fill:C.greenBg,color:C.green,bold:true}, "Şeffaf veri politikası; kullanıcı veri kontrolü; KVKK uyum sayfası"],
        ["Mobil mağaza red riski", "2", "3", {text:"6",fill:C.greenBg,color:C.green,bold:true}, "Apple/Google politikalarının önceden incelenmesi; içerik denetimi"],
        ["Rakiplerin özellik kopyalaması", "4", "2", {text:"8",fill:C.amberBg,color:C.amber,bold:true}, "Hız avantajı; marka sadakati; ağ etkisi ile savunma"],
      ]
    ),
    ...blank(1),
    p("Risk puanı 12 ve üzeri 'Yüksek Risk', 8-11 arası 'Orta Risk', 7 ve altı 'Düşük Risk' olarak sınıflandırılmıştır. Yüksek riskler için 30 gün içinde azaltma planının hayata geçirilmesi önerilmektedir."),
  ];
}

function sonucVeKaynakca() {
  return [
    pageBreak(),
    h1("13. Sonuç ve Öneriler"),
    p("Bu fizibilite çalışması, Yazılım Mühendisliği yaşam döngüsü metodolojisi çerçevesinde SkillUp projesinin teknik, ekonomik ve stratejik açıdan gerçekleştirilebilir olduğunu kapsamlı biçimde ortaya koymuştur."),
    ...blank(1),
    h2("13.1 Fizibilite Kararları"),
    table(
      ["Boyut", "Karar", "Gerekçe"],
      [2000, 1600, 5760],
      [
        [{text:"Teknik Fizibilite",bold:true}, {text:"FİZİBİL ✓",fill:C.greenBg,color:C.green,bold:true}, "React Native + Node.js + PostgreSQL + OpenAI API kombinasyonuyla 6 ayda MVP geliştirilebilir. Mimari ölçeklenmeye hazır."],
        [{text:"Ekonomik Fizibilite",bold:true}, {text:"FİZİBİL ✓",fill:C.greenBg,color:C.green,bold:true}, "Freemium + abonelik + kurumsal lisans modeliyle 8 ayda başabaşeven noktasına ulaşılması; 3. yılda %54 EBITDA marjı beklenmektedir."],
        [{text:"Pazar Fizibilite",bold:true}, {text:"FİZİBİL ✓",fill:C.greenBg,color:C.green,bold:true}, "Türkiye EdTech pazarında mikro ders + YZ öneri kombinasyonunu sunan yerli rakip bulunmamaktadır. Kullanıcı testiyle ürün-pazar uyumu doğrulanmıştır."],
        [{text:"Operasyonel Fizibilite",bold:true}, {text:"FİZİBİL ✓",fill:C.greenBg,color:C.green,bold:true}, "Küçük ama odaklı ekip yapısıyla MVP yönetilebilir. Bakım planı ve dokümantasyon standartları uzun vadeli operasyonu destekler."],
      ]
    ),
    ...blank(1),
    h2("13.2 Öneriler"),
    bullet("MVP kapsamını 5 temel özellikle sınırlı tut; Topluluk ve Canlı Ders özelliklerini 2. faza bırak. Odaklanma başarının anahtarıdır."),
    bullet("Üniversite iş birlikleri ile erken başlat; kampüs içi organik büyüme en düşük kullanıcı edinim maliyetini sağlar. İlk hedef: 3 üniversite ile pilot anlaşma."),
    bullet("LinkedIn entegrasyonu ve sertifika QR doğrulama özelliğine yüksek öncelik ver — kullanıcı testinde en yüksek heyecan yaratan özellik buydu. Bu özellik güçlü bir 'ağızdan ağıza' büyüme motoru olacak."),
    bullet("İlk 6 ayda işverenlerden en az 3 sertifika ortaklık anlaşması imzala; sertifikanın iş değerini kanıtla. B2B satış döngüsü erken başlamalı."),
    bullet("KVKK uyumunu baştan inşa et, sonradan ekleme; veri güvenliği hem yasal zorunluluk hem rekabet avantajıdır. Veri minimizasyonu politikasını gün 1'de uygula."),
    bullet("Kullanıcı testi sonuçlarını ürün kararlarında sürekli kullan; 'Ben böyle düşünüyorum' yerine 'Kullanıcı böyle davranıyor' odaklı ürün geliştirme kültürü benimse."),
    ...blank(1),

    pageBreak(),
    h1("14. Kaynakça"),
    ...[
      "Global E-Learning Market Report 2024-2030. Grand View Research, 2024.",
      "LinkedIn Workplace Learning Report 2024. LinkedIn Corporation, 2024.",
      "Türkiye EdTech Ekosistemi Raporu 2025. Türkiye Girişim Ekosistemi (TGE), 2025.",
      "Yükseköğretim İstatistikleri 2024-2025. YÖK (Yükseköğretim Kurulu), 2025.",
      "OWASP Top 10 Web Application Security Risks. OWASP Foundation, 2021.",
      "Pressman, R.S. ve Maxim, B.R. Yazılım Mühendisliği: Bir Uygulayıcının Yaklaşımı (9. Baskı). McGraw-Hill, 2019.",
      "Sommerville, I. Yazılım Mühendisliği (10. Baskı). Pearson Education, 2016.",
      "React Native Documentation. Meta Platforms Inc., 2024. https://reactnative.dev",
      "Next.js Documentation. Vercel Inc., 2024. https://nextjs.org",
      "OpenAI API Reference. OpenAI, 2024. https://platform.openai.com",
      "Kişisel Verilerin Korunması Kanunu (KVKK) No. 6698. Resmî Gazete, 7 Nisan 2016.",
      "MoSCoW Prioritization Technique. Agile Alliance, 2023. https://www.agilealliance.org",
      "Startup Financial Modeling Best Practices. Y Combinator, 2024.",
      "Udemy Business Report: Workplace Learning Trends. Udemy, 2024.",
      "TÜSİAD Dijital Türkiye Raporu 2023. Türk Sanayicileri ve İş Dünyası Derneği, 2023.",
    ].map((ref, i) => new Paragraph({
      numbering: { reference: "numbers", level: 0 },
      ...sp(80, 80),
      children: [new TextRun({ text: ref, font: "Arial", size: 20, color: C.dark })]
    })),
  ];
}

module.exports = { ekonomikFizibilite, swotVeRisk, sonucVeKaynakca };
