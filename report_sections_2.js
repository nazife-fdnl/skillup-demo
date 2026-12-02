// Bölümler 4-5: Planlama, Sistem Analizi
const { C, sp, cell, pageBreak, h1, h2, h3, p, bullet, blank, table,
  Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType, PageBreak, LevelFormat,
  headBorders, thinBorders } = require('./report_helpers');

function planlama() {
  return [
    pageBreak(),
    h1("4. Planlama"),
    p("Yazılım Mühendisliği yaşam döngüsünün ilk aşaması olan Planlama; proje kaynaklarının belirlenmesini, maliyetlerin kestirilmesini, proje ekip yapısının oluşturulmasını ve ayrıntılı proje planının hazırlanmasını kapsar. Bu bölümde SkillUp projesi için tüm planlama çıktıları sunulmaktadır."),
    ...blank(1),
    h2("4.1 İnsan Kaynakları"),
    p("Proje ekibi aşağıdaki rollerden oluşmaktadır. Her rolün hangi proje aşamasında görev alacağı ve çalışma süreleri belirlenmiştir:"),
    ...blank(1),
    table(
      ["Rol", "Kişi Sayısı", "Görev Süre", "Görev Aşamaları", "Aylık Maliyet"],
      [2500, 1200, 1200, 2800, 1660],
      [
        ["Kıdemli Fullstack Geliştirici", "1", "26 hafta", "Tasarım, Gerçekleştirim, Test", "35.000 TL"],
        ["UI/UX Tasarımcı (part-time)", "1", "18 hafta", "Analiz, Tasarım, Test", "12.000 TL"],
        ["Sistem Analisti / Proje Yöneticisi", "1", "26 hafta", "Tüm aşamalar", "Kurucu — ücretsiz"],
        ["İçerik Koordinatörü", "1", "Faz 2'den itibaren", "Gerçekleştirim, Bakım", "15.000 TL"],
        ["Test Uzmanı (part-time)", "1", "8 hafta", "Test ve Doğrulama", "8.000 TL"],
      ]
    ),
    ...blank(1),
    h2("4.2 Donanım Kaynakları"),
    p("Yazılım geliştirme ortamının gerçek kullanım ortamından ayrı tutulması ilkesi doğrultusunda aşağıdaki donanım yapılandırması planlanmıştır:"),
    ...blank(1),
    table(
      ["Kaynak", "Açıklama", "Edinilme Zamanı", "Maliyet"],
      [2200, 3560, 1800, 1800],
      [
        ["Geliştirici İş İstasyonları", "2× MacBook Pro (M3) — geliştirme ve tasarım", "Proje başlangıcı", "Mevcut"],
        ["Geliştirme Sunucusu", "AWS EC2 t3.medium — staging ortamı", "Hafta 1", "2.400 TL/ay"],
        ["Üretim Sunucusu", "AWS EC2 t3.large — production ortamı", "Hafta 10", "4.800 TL/ay"],
        ["CDN Altyapısı", "Cloudflare R2 + Stream — video ve statik dosya", "Hafta 8", "1.500 TL/ay"],
        ["Veritabanı Sunucusu", "AWS RDS PostgreSQL db.t3.small", "Hafta 3", "1.800 TL/ay"],
        ["Test Cihazları", "2× Android, 1× iPhone — mobil test için", "Hafta 6", "Mevcut"],
      ]
    ),
    ...blank(1),
    h2("4.3 Yazılım Kaynakları"),
    p("Projede kullanılacak yazılım geliştirme araçları (CASE araçları dahil) aşağıda listelenmiştir:"),
    ...blank(1),
    table(
      ["Araç / Yazılım", "Kullanım Amacı", "Lisans", "Edinilme Tarihi"],
      [2400, 3560, 1600, 1800],
      [
        ["VS Code + Eklentiler", "Ana geliştirme ortamı (IDE)", "Ücretsiz", "Hafta 1"],
        ["Figma", "UI/UX tasarım ve prototipleme (CASE: Prototipleme aracı)", "Ücretsiz/Pro", "Hafta 1"],
        ["GitHub", "Sürüm kontrolü ve kaynak kod yönetimi", "Ücretsiz", "Hafta 1"],
        ["GitHub Actions", "CI/CD pipeline — otomatik test ve deploy", "Ücretsiz", "Hafta 3"],
        ["Jest + Detox", "Birim test ve mobil entegrasyon test aracı", "Ücretsiz", "Hafta 8"],
        ["Postman", "API test ve dokümantasyon aracı", "Ücretsiz", "Hafta 4"],
        ["Notion", "Proje yönetimi ve dokümantasyon", "Ücretsiz", "Hafta 1"],
        ["draw.io", "Sistem ve mimari diyagramları (CASE: Modelleme aracı)", "Ücretsiz", "Hafta 2"],
      ]
    ),
    ...blank(1),
    h2("4.4 Maliyet Kestirimi"),
    p("Proje maliyetleri iki ana kategoride incelenmiştir: MVP geliştirme maliyeti (0-6. ay) ve ölçeklenme maliyeti (7-12. ay)."),
    ...blank(1),
    h3("MVP Geliştirme Maliyeti (0-6. Ay)"),
    table(
      ["Maliyet Kalemi", "Aylık", "6 Aylık Toplam", "% Pay"],
      [3760, 1600, 2200, 1800],
      [
        ["Kıdemli Fullstack Geliştirici", "35.000 TL", "210.000 TL", "%56"],
        ["UI/UX Tasarımcı (part-time)", "12.000 TL", "72.000 TL", "%19,2"],
        ["Bulut Altyapısı (AWS + Cloudflare)", "4.500 TL", "27.000 TL", "%7,2"],
        ["API Ücretleri (OpenAI, SMS, E-posta)", "3.500 TL", "21.000 TL", "%5,6"],
        ["Pazarlama ve Kullanıcı Edinimi", "5.000 TL", "30.000 TL", "%8"],
        ["Diğer Operasyonel Giderler", "2.500 TL", "15.000 TL", "%4"],
        [{text:"TOPLAM MVP MALİYETİ", bold:true}, {text:"62.500 TL",bold:true}, {text:"375.000 TL",bold:true,fill:C.indigo,color:C.white}, {text:"%100",bold:true}],
      ]
    ),
    ...blank(1),
    h2("4.5 Proje Ekip Yapısı"),
    p("Proje ekibi matris organizasyon yapısında çalışacaktır. Ekip liderliği kurucu/proje yöneticisi tarafından üstlenilecek; teknik kararlar kıdemli geliştirici ile birlikte alınacaktır."),
    ...blank(1),
    table(
      ["Görev", "Sorumlu", "Süre", "Beklenen Çıktı"],
      [2800, 2000, 1560, 3000],
      [
        ["Proje Planlama ve Koordinasyon", "Proje Yöneticisi", "Sürekli", "Proje planı, toplantı notları"],
        ["Gereksinim Analizi", "Sistem Analisti + Geliştirici", "Hafta 1-3", "Gereksinim raporu"],
        ["Sistem ve Arayüz Tasarımı", "UI/UX Tasarımcı + Geliştirici", "Hafta 3-6", "Figma prototipi, mimari diyagram"],
        ["Backend Geliştirme", "Kıdemli Geliştirici", "Hafta 4-18", "API, veritabanı, servisler"],
        ["Frontend/Mobil Geliştirme", "Kıdemli Geliştirici", "Hafta 6-20", "iOS/Android uygulaması"],
        ["Test ve Doğrulama", "Test Uzmanı + Geliştirici", "Hafta 16-22", "Test raporu, hata giderim"],
        ["Canlıya Alma (Deploy)", "Kıdemli Geliştirici + PM", "Hafta 23-26", "Canlı sistem, kullanıcı kılavuzu"],
      ]
    ),
    ...blank(1),
    h2("4.6 Projenin İzlenme Yöntemi"),
    p("Proje ilerlemesi iki haftada bir yapılan sprint değerlendirme toplantılarıyla izlenecektir. Temel izleme metrikleri şunlardır:"),
    ...blank(1),
    bullet("Tamamlanan kullanıcı hikayeleri sayısı / planlanan sayı (velocity)"),
    bullet("Açık hata sayısı ve öncelik dağılımı (Sentry üzerinden)"),
    bullet("Test kapsamı yüzdesi (hedef: %80 kod kapsamı)"),
    bullet("Maliyet gerçekleşme oranı (bütçe vs. harcama)"),
    bullet("Sprint hedef gerçekleşme oranı (hedef: min. %85)"),
  ];
}

function sistemAnalizi() {
  return [
    pageBreak(),
    h1("5. Sistem Analizi"),
    p("Sistem Analizi aşamasının amacı, sistemin işlevlerini ve kesin gereksinimleri açıklığa kavuşturmak ve belirli bir formatta dokümante etmektir. Bu bölüm; gereksinim toplama, işlevsel ve işlevsel olmayan gereksinimler, kullanıcı arayüzü prototipleme ve veri modeli çalışmalarını kapsamaktadır."),
    ...blank(1),
    h2("5.1 Gereksinim Verisi Toplama Yöntemi"),
    p("SkillUp için gereksinim verileri üç farklı yöntemle toplanmıştır:"),
    ...blank(1),
    table(
      ["Yöntem", "Açıklama", "Sonuç"],
      [2000, 4200, 3160],
      [
        ["Karşılıklı Görüşme (Anket)", "Hedef kitleden 3 kişiyle birebir kullanılabilirlik testi yapıldı; görev listesi verildi", "12 gereksinim tespit edildi"],
        ["Gözlem", "Test sırasında kullanıcı davranışları gözlemlendi; beklenmedik kullanım örüntüleri not edildi", "4 tasarım kararı değiştirildi"],
        ["Rakip Ürün Analizi", "7 rakip platform incelendi; özellik matrisi oluşturuldu; eksik özellikler belirlendi", "3 farklılaştırıcı belirlendi"],
      ]
    ),
    ...blank(1),
    h2("5.2 İşlevsel Gereksinimler"),
    p("İşlevsel gereksinim; sistem ile çevresi arasındaki iletişimi belirleyen, kullanıcıların ihtiyaçlarını karşılayacak gereksinimlerdir. SkillUp için tespit edilen işlevsel gereksinimler öncelik sırasıyla aşağıda sunulmaktadır:"),
    ...blank(1),
    table(
      ["Kod", "Gereksinim", "Öncelik", "Faz"],
      [700, 5400, 1500, 1760],
      [
        ["GRQ-01", "Kullanıcı e-posta veya Google/Apple hesabıyla kayıt olabilmelidir", "KRİTİK", "MVP"],
        ["GRQ-02", "Kullanıcı anahtar kelime, kategori ve seviyeye göre kurs arayabilmelidir", "KRİTİK", "MVP"],
        ["GRQ-03", "Kullanıcı kursa kaydolabilmeli; video dersleri 5-15 dakikalık mikro formatta izleyebilmelidir", "KRİTİK", "MVP"],
        ["GRQ-04", "Sistem, kullanıcının kaldığı dersi hatırlamalı; sonraki girişte devam etmelidir", "KRİTİK", "MVP"],
        ["GRQ-05", "Her dersin sonunda en az 3 soruluk quiz sunulmalıdır; anlık geri bildirim verilmelidir", "KRİTİK", "MVP"],
        ["GRQ-06", "Kullanıcı tamamlanan dersler, quiz puanları ve haftalık aktiviteyi görebilmelidir", "YÜKSEK", "MVP"],
        ["GRQ-07", "Kursu tamamlayan kullanıcıya otomatik dijital sertifika üretilmelidir", "KRİTİK", "MVP"],
        ["GRQ-08", "Sertifika LinkedIn profiline ve sosyal medyaya paylaşılabilmeli; QR ile doğrulanabilmelidir", "YÜKSEK", "MVP"],
        ["GRQ-09", "Sistem, kullanıcının geçmiş aktivitelerine göre kurs önerisi yapmalıdır (YZ tabanlı)", "YÜKSEK", "MVP"],
        ["GRQ-10", "Kullanıcı rozet kazanmalı; haftalık öğrenme serisi takip edilmelidir", "ORTA", "MVP"],
        ["GRQ-11", "Kullanıcı günlük hatırlatma bildirimi alabilmelidir (push notification)", "ORTA", "MVP"],
        ["GRQ-12", "Eğitmen içerik yükleyebilmeli, düzenleyebilmeli; panel üzerinden yönetebilmelidir", "ORTA", "Faz 2"],
        ["GRQ-13", "Kullanıcılar soru sorabilmeli; diğer öğrenciler ve eğitmen yanıt verebilmelidir (forum)", "DÜŞÜK", "Faz 2"],
      ]
    ),
    ...blank(1),
    h2("5.3 İşlevsel Olmayan Gereksinimler"),
    p("İşlevsel olmayan gereksinimler; sistemin nasıl çalışacağını, kalitesini ve kısıtlarını tanımlar. Bu gereksinimler sistemin 'ne' yapacağından çok 'nasıl' yapacağını belirler."),
    ...blank(1),
    table(
      ["Kategori", "Gereksinim", "Hedef Değer"],
      [1800, 4800, 2760],
      [
        ["Performans", "Sayfa ilk içerik yükleme süresi (LCP)", "< 2,5 saniye"],
        ["Performans", "API yanıt süresi (P95 yüzdelik dilim)", "< 200 milisaniye"],
        ["Performans", "Video başlatma süresi (CDN ile)", "< 3 saniye"],
        ["Güvenilirlik", "Sistem erişilebilirliği (SLA)", "Yılda %99,5 uptime"],
        ["Güvenilirlik", "Eş zamanlı kullanıcı kapasitesi (MVP)", "10.000 aktif kullanıcı"],
        ["Güvenlik", "Tüm bağlantılarda şifreleme standardı", "TLS 1.3"],
        ["Güvenlik", "Kullanıcı parolalarının saklanma yöntemi", "bcrypt (work factor: 12)"],
        ["Güvenlik", "KVKK uyumu", "Tam uyum — veri işleme logu"],
        ["Kullanılabilirlik", "Lighthouse erişilebilirlik skoru", "> 90 / 100"],
        ["Kullanılabilirlik", "Mobil uyumluluk", "iOS 16+ ve Android 12+"],
        ["Ölçeklenebilirlik", "Kullanıcı artışında yatay ölçeklenme", "Konteyner tabanlı (Docker/K8s)"],
        ["Bakım Yapılabilirlik", "Kod belgelendirme kapsamı", "API: %100, iş mantığı: %80"],
      ]
    ),
    ...blank(1),
    h2("5.4 Kullanıcı Arayüzü Prototipleme (KAP)"),
    p("Gereksinim çalışması sırasında Figma üzerinde kullanıcı arayüzü prototipleri hazırlanmış ve hedef kitle temsilcileriyle test edilmiştir. Ekranlar kullanıcı onayı alındıktan sonra kesinleşmiş; tüm ekranların aynı şablon üzerine oturtulduğu tasarım sistemi oluşturulmuştur."),
    ...blank(1),
    table(
      ["Ekran", "Bileşenler", "Test Sonucu", "Değişiklik"],
      [1600, 4000, 2000, 1760],
      [
        ["Ana Sayfa", "Kişiselleştirilmiş selamlama, devam eden dersler, önerilen kurslar", "Kullanıcılar ilk 5 sn'de hedefi anladı", "Kart boyutu büyütüldü"],
        ["Keşfet", "Arama çubuğu, filtreler (kategori/seviye/süre), kurs listesi", "Filtreler kolay bulundu", "Ders süresi filtresi eklendi"],
        ["Derslerim", "Sekme yapısı (devam eden / tamamlanan), ilerleme çubuğu, devam et butonu", "Devam et butonu hemen fark edildi", "Süre bilgisi kart üstüne eklendi"],
        ["Alıştırmalar", "Quiz kartı, soru-cevap arayüzü, anlık geri bildirim, puan göstergesi", "5 sorudan 4'ü doğru yanıtlandı", "Yanlış yanıt açıklaması eklendi"],
        ["İlerleme Takibi", "Haftalık bar grafik, istatistik kartları, rozet koleksiyonu", "Grafik motive edici bulundu", "Günlük hedef göstergesi eklendi"],
        ["Sertifikalarım", "Sertifika kartı (aktif/kilitli), indir/LinkedIn/paylaş butonları", "LinkedIn butonu en çok tıklanan öğe", "QR doğrulama önizlemesi eklendi"],
      ]
    ),
    ...blank(1),
    h2("5.5 Veri Modeli — Varlık İlişki Şeması"),
    p("Sistemin temel varlıkları ve aralarındaki ilişkiler aşağıda tanımlanmıştır. İlişki türleri Nesne-İlişki Şeması gösterimine göre belirtilmiştir:"),
    ...blank(1),
    table(
      ["Varlık", "Temel Özellikler", "İlişki"],
      [1600, 4800, 2960],
      [
        ["users", "id, ad, soyad, email, şifre_hash, rol, profil_foto, oluşturulma_tarihi", "1 kullanıcı → N kayıt (enrollments)"],
        ["courses", "id, başlık, açıklama, eğitmen_id, kategori, süre_dk, seviye, fiyat, durum", "1 kurs → N ders (lessons)"],
        ["lessons", "id, kurs_id, başlık, video_url, süre_sn, sıra, ücretsiz_önizleme", "1 ders → N quiz (quizzes)"],
        ["enrollments", "id, kullanıcı_id, kurs_id, ilerleme_yüzdesi, son_ders_id, tamamlanma_tarihi", "1 kayıt → 1 kullanıcı + 1 kurs (M:N)"],
        ["certificates", "id, kullanıcı_id, kurs_id, sertifika_no, qr_kodu, linkedin_url, yayın_tarihi", "1 sertifika → 1 kullanıcı + 1 kurs"],
        ["quizzes", "id, ders_id, soru, seçenekler (JSON), doğru_cevap, açıklama", "1 quiz → N deneme (quiz_attempts)"],
        ["quiz_attempts", "id, kullanıcı_id, quiz_id, puan, yanıt_detayı (JSON), tamamlanma_tarihi", "1 deneme → 1 kullanıcı + 1 quiz"],
        ["badges", "id, ad, ikon, gereksinim_türü, gereksinim_değeri, açıklama", "M kullanıcı ↔ M rozet (user_badges)"],
        ["user_badges", "id, kullanıcı_id, rozet_id, kazanılma_tarihi", "Kullanıcı-Rozet köprü tablosu"],
      ]
    ),
    ...blank(1),
    h2("5.6 Kullanıcı Hikayeleri (User Stories)"),
    p("Kullanıcı hikayeleri, Nazife Fidanol personası üzerinden Agile metodolojisi kapsamında tanımlanmıştır. Her hikaye 'Kim olarak, ne yapabilmeliyim, çünkü neden' formatındadır:"),
    ...blank(1),
    table(
      ["Kod", "Kullanıcı Hikayesi", "Kabul Kriteri"],
      [700, 5400, 3260],
      [
        ["US-01", "Nazife olarak, e-posta veya Google ile hızlıca kayıt olabilmeliyim; çünkü platforma hemen başlamak için zaman kaybetmek istemiyorum", "Kayıt 60 sn'den kısa sürmeli; e-posta doğrulaması yapılmalı"],
        ["US-02", "Nazife olarak, ilgi alanım ve kariyer hedefime göre filtrelenebilir kurslar görebilmeliyim; çünkü ihtiyacıma uygun içeriği hızlı bulmak istiyorum", "En az 3 filtre seçeneği; her kurs kartında süre ve seviye gösterilmeli"],
        ["US-03", "Nazife olarak, dersleri 15 dakikadan kısa parçalar hâlinde izleyebilmeliyim; çünkü otobüste bile tamamlayabileceğim içerikler istiyorum", "Tüm dersler ≤15 dk; ilerleme otomatik kaydedilmeli"],
        ["US-04", "Nazife olarak, uygulamayı kapattıktan sonra açtığımda tam kaldığım yerden devam edebilmeliyim; çünkü her seferinde nerede kaldığımı aramak istemiyorum", "Son izlenen saniyeden devam etmeli; otomatik not alma"],
        ["US-05", "Nazife olarak, kursu tamamladığımda otomatik dijital sertifika alabilmeliyim; çünkü LinkedIn profilime eklemek ve iş başvurularında kullanmak istiyorum", "Sertifika PDF olarak indirilebilmeli; LinkedIn'e tek tıkla eklenebilmeli; QR ile doğrulanabilmeli"],
        ["US-06", "Nazife olarak, haftalık kaç ders yaptığımı ve genel ilerlemeyi görebilmeliyim; çünkü motivasyonumu korumak için somut ilerleme görmem gerekiyor", "Haftalık grafik gösterilmeli; bu haftaki ders sayısı ve süre öne çıkarılmalı"],
        ["US-07", "Nazife olarak, quiz sonucunda nerede hata yaptığımı ve neden yanlış olduğunu görebilmeliyim; çünkü sadece doğru/yanlış bilmek yetmiyor, öğrenmek istiyorum", "Her yanlış cevapta açıklama metni gösterilmeli"],
        ["US-08", "Nazife olarak, günlük öğrenme serime devam ettiğimde rozet kazanabilmeliyim; çünkü küçük ödüller motivasyonumu artırıyor", "7, 14, 30 günlük seri rozetleri; bildirimle kutlama mesajı"],
      ]
    ),
    ...blank(1),
    h2("5.7 Kullanıcı Testi Sonuçları"),
    p("Prototip üzerinde 3 farklı kullanıcı profiliyle yüz yüze kullanılabilirlik testi gerçekleştirilmiştir:"),
    ...blank(1),
    table(
      ["Katılımcı", "Yaş/Profil", "Ort. Puan", "Olumlu Yorum", "Eleştiri"],
      [1400, 1800, 1200, 3000, 1960],
      [
        ["Elif K.", "24 — Üniversite son sınıf", "4,0/5,0", "Sertifika özelliği heyecanlandırdı; tasarım profesyonel", "İlerleme çubuğu daha büyük olmalı"],
        ["Mert A.", "27 — Yazılım geliştirici", "3,0/5,0", "Alıştırmalar bölümü pratik öğrenme için iyi", "Ders süresi önceden görülmeli; navigasyon karmaşık"],
        ["Selin T.", "22 — Yeni mezun", "4,0/5,0", "İlerleme grafiği motive edici; sertifika özgüveni artırıyor", "'LinkedIn'e ekleyebilir miyim?' — paylaşım butonu şart"],
        [{text:"ORTALAMA", bold:true}, "—", {text:"3,7/5,0",bold:true,fill:C.indigoLight,color:C.indigo}, "Tasarım temiz; sertifika değerli bulundu", "Navigasyon + süre bilgisi + paylaşım"],
      ]
    ),
  ];
}

module.exports = { planlama, sistemAnalizi };
