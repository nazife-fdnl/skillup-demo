// Bölümler 6-9: Tasarım, Gerçekleştirim, Test, Bakım
const { C, sp, cell, pageBreak, h1, h2, h3, p, bullet, blank, table,
  Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType, PageBreak, LevelFormat,
  headBorders, thinBorders } = require('./report_helpers');

function tasarim() {
  return [
    pageBreak(),
    h1("6. Tasarım"),
    p("Tasarım aşaması; Sistem Analizi çalışması sonucunda üretilen Mantıksal Modelin Fiziksel Modele dönüştürülme çalışmasıdır. Bu aşamada sistemin hangi parçalardan oluşacağı, parçalar arasındaki ilişkiler, parçaların iç yapısı ve gerekecek veri yapısının fiziksel biçimi tasarlanmıştır."),
    ...blank(1),
    h2("6.1 Tasarım Kavramları"),
    p("SkillUp tasarımında üç temel tasarım kavramı uygulanmıştır:"),
    ...blank(1),
    bullet("Soyutlama (Abstraction): Sistem katmanlı mimariye bölünmüş; her katman yalnızca kendi seviyesiyle ilgili detayları yönetmektedir. Kullanıcı arayüzü katmanı iş mantığından, iş mantığı veri erişim katmanından tamamen bağımsız tutulmuştur."),
    bullet("Modülerlik (Modularity): Sistem birbirinden bağımsız çalışabilen modüllere ayrılmıştır. Her modülün net sorumlulukları, giriş/çıkış arabirimleri ve bağımsız test edilebilirliği vardır."),
    bullet("İyileştirme (Enhancement): İlk tasarım iterasyonundan sonra kullanıcı testleri ve teknik değerlendirmeler sonucunda tasarımda ayrıntı ve düzeltmeler yapılmış; sertifika paylaşım özelliği ve ders süresi göstergesi sonradan eklenmiştir."),
    ...blank(1),
    h2("6.2 Mimari Tasarım (Yapı Tasarımı)"),
    p("SkillUp, modern web ve mobil uygulamalarında kanıtlanmış mikro servis mimarisini benimsemektedir. Sistem dört ana katmandan oluşmaktadır:"),
    ...blank(1),
    table(
      ["Katman", "Bileşenler", "Sorumluluk", "Teknoloji"],
      [1600, 2400, 2600, 2760],
      [
        ["Sunum Katmanı", "Mobil App, Web App", "Kullanıcı arayüzü; kullanıcı etkileşimleri", "React Native (Expo), Next.js 15"],
        ["API Katmanı", "REST API, GraphQL", "İş mantığı; kimlik doğrulama; yetkilendirme", "Node.js + Fastify"],
        ["Servis Katmanı", "Auth, Kurs, Sertifika, YZ, Bildirim servisleri", "Domain iş mantığı; harici entegrasyonlar", "Node.js mikroservisleri"],
        ["Veri Katmanı", "PostgreSQL, Redis, S3", "Kalıcı veri depolama; önbellekleme; dosya saklama", "AWS RDS, Redis Cloud, Cloudflare R2"],
      ]
    ),
    ...blank(1),
    h2("6.3 Modül Tasarımı — İşlevsel Bağımsızlık"),
    p("Sistemin ana modülleri, yüksek yapışıklık (high cohesion) ve düşük bağlaşıklık (low coupling) ilkelerine göre tasarlanmıştır. Her modülün tek bir sorumluluğu vardır:"),
    ...blank(1),
    table(
      ["Modül Adı", "Alt Modüller", "Giriş", "Çıkış", "Bağımlılıklar"],
      [1700, 2200, 1600, 1600, 2260],
      [
        ["Kimlik Doğrulama", "Kayıt, Giriş, Şifre sıfırlama, Token yönetimi", "Kullanıcı bilgileri", "JWT token, refresh token", "Kullanıcı modülü"],
        ["Kurs Yönetimi", "Kurs listeleme, arama, filtreleme, kayıt", "Arama parametreleri", "Kurs listesi, detay", "Kullanıcı, Öneri modülü"],
        ["Ders ve Video", "Video akışı, ilerleme kaydetme, not alma", "Kullanıcı ID, ders ID", "Video URL, ilerleme %", "Kurs, CDN servisi"],
        ["Quiz ve Test", "Soru sunma, cevap değerlendirme, puanlama", "Ders ID, cevaplar", "Puan, geri bildirim", "Ders modülü"],
        ["İlerleme Takibi", "Tamamlanma %, rozet, seri takibi, grafik", "Kullanıcı etkinlikleri", "Dashboard verileri", "Kurs, Quiz modülü"],
        ["Sertifika", "PDF üretme, QR kodlama, LinkedIn entegr.", "Tamamlanma verisi", "Sertifika PDF, QR", "İlerleme modülü, LinkedIn API"],
        ["YZ Öneri", "Kullanıcı profili analizi, kurs öneri skoru", "Kullanıcı geçmişi", "Öneri listesi (top-10)", "OpenAI API, Kurs modülü"],
        ["Bildirim", "Push, e-posta, SMS bildirimleri", "Tetikleyici olay", "Gönderim onayı", "Tüm modüller"],
      ]
    ),
    ...blank(1),
    h2("6.4 Veri Tasarımı"),
    p("Veri tasarımı, sistemin veri yapısının fiziksel biçimini belirler. SkillUp için PostgreSQL ilişkisel veritabanı tercih edilmiş; kritik tablolar ve ilişkileri aşağıda tanımlanmıştır:"),
    ...blank(1),
    h3("6.4.1 Temel Tablo Yapıları"),
    table(
      ["Tablo", "Alanlar (Temel)", "İndeksler", "İlişkiler"],
      [1400, 4000, 2000, 1960],
      [
        ["users", "id (PK), email (UNIQUE), şifre_hash, rol, aktif, oluşturulma_tarihi", "email, oluşturulma_tarihi", "enrollments, certificates, badges"],
        ["courses", "id (PK), başlık, açıklama, eğitmen_id (FK), kategori, süre_dk, seviye, fiyat, yayın_durumu", "kategori, seviye, fiyat", "lessons, enrollments"],
        ["lessons", "id (PK), kurs_id (FK), başlık, video_url, süre_sn, sıra_no, ücretsiz_önizleme", "kurs_id, sıra_no", "quizzes, user_progress"],
        ["enrollments", "id (PK), kullanıcı_id (FK), kurs_id (FK), ilerleme_%, son_ders_id (FK), tamamlanma_tarihi", "kullanıcı_id + kurs_id (UNIQUE)", "users, courses, lessons"],
        ["certificates", "id (PK), kullanıcı_id (FK), kurs_id (FK), sertifika_no (UNIQUE), qr_hash, linkedin_url, yayın_tarihi", "kullanıcı_id, sertifika_no", "users, courses"],
        ["quizzes", "id (PK), ders_id (FK), soru_metni, seçenekler (JSONB), doğru_indeks, açıklama", "ders_id", "lessons, quiz_attempts"],
      ]
    ),
    ...blank(1),
    h2("6.5 Tasarlanması Gereken Ortak Alt Sistemler"),
    p("Yazılım Mühendisliği ilkelerine göre büyük sistemlerde mutlaka tasarlanması gereken ortak alt sistemler SkillUp için aşağıdaki şekilde yapılandırılmıştır:"),
    ...blank(1),
    table(
      ["Alt Sistem", "SkillUp Uygulaması", "Teknoloji"],
      [2000, 4400, 2960],
      [
        ["Yetkilendirme Alt Sistemi", "JWT tabanlı; 3 rol: kullanıcı, eğitmen, admin; RBAC (Rol Tabanlı Erişim Kontrolü)", "Supabase Auth + özel middleware"],
        ["Güvenlik Alt Sistemi", "TLS 1.3 şifreleme; bcrypt parola hash; rate limiting (100 istek/dk); CORS politikası; XSS/SQL injection koruması", "Helmet.js, express-rate-limit, Zod"],
        ["Yedekleme Alt Sistemi", "Günlük otomatik veritabanı yedeği; 30 günlük saklama; farklı bölgeye kopyalama", "AWS RDS otomatik yedekleme"],
        ["Veri Transferi Alt Sistemi", "API üzerinden JSON formatında; Gzip sıkıştırma; CDN önbellekleme; video akışı (HLS protokolü)", "Cloudflare CDN, Cloudflare Stream"],
        ["Arşiv Alt Sistemi", "Silinen kullanıcı verilerinin KVKK gereği 2 yıl arşivlenmesi; sertifikaların kalıcı saklanması", "AWS S3 Glacier"],
        ["Dönüştürme Alt Sistemi", "Video yükleme → HLS formatına dönüştürme; sertifika HTML → PDF dönüştürme", "Cloudflare Stream, Puppeteer"],
      ]
    ),
    ...blank(1),
    h2("6.6 Arayüz Tasarımı"),
    p("Kullanıcı arayüzü tasarımında tutarlılık ve kullanım kolaylığı temel prensip olarak benimsenmiştir. Tüm ekranlar aynı tasarım sistemi şablonu üzerine oturtulmuştur:"),
    ...blank(1),
    bullet("Renk Sistemi: Birincil renk İndigo (#4F46E5), ikincil renk Cyan (#06B6D4), vurgu rengi Amber (#F59E0B), arka plan Slate White (#F8FAFC)."),
    bullet("Tipografi: Inter fontu; başlıklar 18-24pt arası kalın; gövde metni 14-16pt normal ağırlık."),
    bullet("Komponent Kütüphanesi: Buton (primary/secondary/outline), kart, ilerleme çubuğu, rozet, modal — tüm ekranlarda tutarlı kullanım."),
    bullet("Navigasyon: 6 öğeli alt navigasyon çubuğu; aktif sekme İndigo rengiyle vurgulanır; maksimum 2 adımda herhangi bir ekrana ulaşım garantisi."),
    bullet("Hata Affetme: Yanlış girişlerde kırılmama; açıklayıcı hata mesajları; geri alma imkânı."),
    bullet("Veri Çokluğundan Kaçınma: Her ekranda en fazla 5 bilgi öğesi; grafik ve görseller sayısal ifadelerin önünde."),
    ...blank(1),
    h2("6.7 Tasarım Kalitesi — Bağlaşıklık ve Yapışıklık"),
    table(
      ["Modül", "Yapışıklık Türü", "Bağlaşıklık Türü", "Değerlendirme"],
      [1900, 2400, 2400, 2660],
      [
        ["Kimlik Doğrulama Modülü", "İşlevsel (Functional) — tek bir amaca hizmet eder", "Veri Bağlaşıklığı (Data) — yalnızca token verisi paylaşır", "YÜKSEK KALİTE"],
        ["Kurs Yönetim Modülü", "İletişimsel (Communicational) — aynı veri üzerinde işlemler", "Damgalı Bağlaşıklık (Stamp) — kurs nesnesi aktarılır", "İYİ"],
        ["YZ Öneri Modülü", "İşlevsel (Functional) — tek işlev: öneri üret", "Veri Bağlaşıklığı (Data) — sadece kullanıcı ID + kurs listesi", "YÜKSEK KALİTE"],
        ["Bildirim Modülü", "Mantıksal (Logical) — benzer bildirim türleri", "Kontrol Bağlaşıklığı (Control) — bildirim türü flag ile seçilir", "KABUL EDİLEBİLİR"],
      ]
    ),
  ];
}

function gerceklestirim() {
  return [
    pageBreak(),
    h1("7. Gerçekleştirim"),
    p("Gerçekleştirim aşaması; Tasarım sonucu üretilen süreç ve veri tabanının fiziksel yapısını içeren fiziksel modelin bilgisayar ortamında çalışan yazılım biçimine dönüştürülmesi çalışmasıdır. Bu aşamada yapılan ilk iş; yazılım geliştirme ortamının seçilmesidir."),
    ...blank(1),
    h2("7.1 Programlama Dili Seçimi"),
    p("Geliştirilecek uygulamaya göre programlama dili seçilmelidir. SkillUp için uygulama türleri ve tercih edilen diller aşağıda gerekçeleriyle sunulmuştur:"),
    ...blank(1),
    table(
      ["Uygulama Türü", "Seçilen Dil/Teknoloji", "Tercih Gerekçesi"],
      [2400, 2400, 4560],
      [
        ["Mobil Uygulama (iOS + Android)", "React Native (TypeScript)", "Tek kod tabanından her iki platforma uygulama; %90 kod paylaşımı; geniş Türkiye geliştirici ekosistemi"],
        ["Web Uygulaması (Frontend)", "Next.js 15 (TypeScript)", "Sunucu taraflı render (SSR) ile SEO desteği; React ekosistemi; Vercel ile kolay dağıtım"],
        ["Backend API", "Node.js + Fastify (TypeScript)", "Yüksek performanslı asenkron I/O; JavaScript ile tam yığın geliştirme; 50.000+ req/sn kapasitesi"],
        ["Veri Tabanı Sorguları", "SQL (PostgreSQL)", "Karmaşık ilişkisel sorgular için güvenilir; ACID uyumu; JSON/JSONB desteği (quiz verileri için)"],
        ["Yapay Zeka Entegrasyon Katmanı", "Python (FastAPI)", "OpenAI/HuggingFace SDK'larının en iyi Python desteği; veri analizi için uygun"],
        ["Altyapı Tanımlama (IaC)", "Terraform + Docker", "Tekrarlanabilir altyapı kurulumu; konteyner tabanlı dağıtım"],
      ]
    ),
    ...blank(1),
    h2("7.2 Veri Tabanı Yönetim Sistemi (VTYS) Seçimi"),
    p("VTYS seçiminde birden fazla kullanıcı desteği, veri soyutlaması, program-veri bağımsızlığı ve birden fazla işlem arası paylaşım kriterleri dikkate alınmıştır:"),
    ...blank(1),
    table(
      ["Kriter", "PostgreSQL", "MongoDB", "MySQL", "Seçim Gerekçesi"],
      [2200, 1840, 1840, 1840, 1640],
      [
        ["ACID Uyumu", "✓ Tam", "Kısmi", "✓ Tam", "Finansal işlemler için kritik"],
        ["JSON/JSONB Desteği", "✓ Yerleşik", "✓ Doğal", "Kısmi", "Quiz seçenekleri JSON saklanacak"],
        ["Ölçeklenebilirlik", "✓ Yüksek", "✓ Yüksek", "Orta", "Uzun vadeli büyüme hedefi"],
        ["Birden Fazla Kullanıcı", "✓ Tam", "✓ Tam", "✓ Tam", "Eş zamanlı 10.000+ kullanıcı"],
        ["Veri Bütünlüğü (FK)", "✓ Güçlü", "✗ Zayıf", "✓ Güçlü", "İlişkisel veri yapısı şart"],
        ["Türkiye Bulut Desteği", "✓ AWS RDS", "✓ Atlas", "✓ AWS RDS", "AWS tercih edildi"],
        [{text:"SONUÇ", bold:true}, {text:"SEÇİLDİ ✓",fill:C.greenBg,color:C.green,bold:true}, "Reddedildi", "Reddedildi", "PostgreSQL en güçlü seçenek"],
      ]
    ),
    ...blank(1),
    h2("7.3 Geliştirme Ortamı Yapılandırması"),
    p("Yazılım geliştirme ortamının gerçek kullanım ortamından ayrı tutulması ilkesi doğrultusunda üç ayrı ortam oluşturulmuştur:"),
    ...blank(1),
    table(
      ["Ortam", "Amaç", "Altyapı", "Erişim"],
      [1500, 3000, 3000, 1860],
      [
        ["Development (Geliştirme)", "Geliştirici makinesinde yerel çalışma ortamı", "Docker Compose: PostgreSQL + Redis + API yerel olarak", "Yalnızca geliştirici"],
        ["Staging (Test)", "Prodüksiyon öncesi entegrasyon ve UAT testi", "AWS EC2 t3.medium + RDS t3.small", "Ekip + test kullanıcıları"],
        ["Production (Üretim)", "Gerçek kullanıcılara hizmet veren canlı sistem", "AWS EC2 t3.large (auto-scaling) + RDS t3.medium", "Tüm kullanıcılar"],
      ]
    ),
    ...blank(1),
    h2("7.4 Kodlama Standartları"),
    bullet("Tüm kod TypeScript ile yazılacak; any tipi kullanımına izin verilmeyecek."),
    bullet("ESLint + Prettier ile otomatik kod biçimlendirme; her commit öncesi hook ile zorunlu."),
    bullet("Fonksiyon başına en fazla 20 satır; sınıf başına en fazla 200 satır (Modülerlik ilkesi)."),
    bullet("Her public fonksiyon için JSDoc açıklaması zorunlu (Belgelendirme standardı)."),
    bullet("API endpoint'leri OpenAPI 3.0 standardında dokümante edilecek (Postman koleksiyonu)."),
    bullet("Veritabanı migration'ları versiyonlu tutulacak; geri alınabilir (reversible) yapıda olacak."),
    ...blank(1),
    h2("7.5 CI/CD Pipeline"),
    p("Sürekli entegrasyon ve sürekli dağıtım (CI/CD) pipeline'ı GitHub Actions üzerinde yapılandırılmıştır:"),
    ...blank(1),
    table(
      ["Adım", "Araç", "Tetikleyici", "Süre Hedefi"],
      [1800, 2000, 2800, 2760],
      [
        ["1. Kod Kalite Denetimi", "ESLint + TypeScript derleyici", "Her pull request'te", "< 2 dk"],
        ["2. Birim Testleri", "Jest", "Her pull request'te", "< 5 dk"],
        ["3. Entegrasyon Testleri", "Jest + Supertest", "main branch'e merge'de", "< 10 dk"],
        ["4. Güvenlik Taraması", "Snyk + GitHub Dependabot", "Günlük otomatik", "< 5 dk"],
        ["5. Staging'e Deploy", "Vercel + AWS CodeDeploy", "main branch'e merge'de", "< 8 dk"],
        ["6. Prodüksiyona Deploy", "AWS CodeDeploy (mavi-yeşil)", "Manuel onay sonrası", "< 15 dk"],
      ]
    ),
  ];
}

function testVeDogrulama() {
  return [
    pageBreak(),
    h1("8. Test ve Doğrulama"),
    p("Test; bir sistemin veya bileşenlerinin belirli şartları yerine getirip getirmediğini belirlemek amacıyla değerlendirilmesidir. Doğrulama (Verification) — 'Sistemi doğru mu yaptık?' sorusunu; Geçerleme (Validation) — 'Doğru sistemi mi yaptık?' sorusunu yanıtlar."),
    ...blank(1),
    h2("8.1 Test Stratejisi"),
    p("SkillUp için test stratejisi, yazılım yaşam döngüsünün her aşamasında kaliteyi güvence altına almak üzere çok katmanlı yaklaşım benimsemektedir:"),
    ...blank(1),
    table(
      ["Test Türü", "Tanım", "Kim Yapar?", "Araç", "Kapsam Hedefi"],
      [1500, 2800, 1500, 1500, 2060],
      [
        ["Birim Testi", "Her modülün/fonksiyonun bağımsız olarak test edilmesi; iç sistem tasarımı bilinir", "Geliştirici", "Jest", "%80 kod kapsamı"],
        ["Entegrasyon Testi", "Modüller arası etkileşimin test edilmesi; API endpoint'lerinin doğrulanması", "Geliştirici + Test Uzmanı", "Jest + Supertest", "Tüm API endpoint'leri"],
        ["Siyah Kutu Testi", "İç tasarıma bakılmadan gereksinimler temel alınarak işlevsellik testi", "Test Uzmanı", "Manuel + Postman", "Tüm kullanıcı hikayeleri"],
        ["Beyaz Kutu Testi", "Kaynak kod mantığına dayalı test; dal ve koşul kapsamı", "Geliştirici", "Jest (coverage)", "Kritik iş mantığı modülleri"],
        ["Kullanıcı Kabul Testi (UAT)", "Son kullanıcıların gerçek senaryolarla sistemi onaylaması", "Son Kullanıcı + PM", "Manuel", "Tüm kullanıcı hikayeleri"],
        ["Regresyon Testi", "Herhangi bir değişiklikten sonra tüm sistemin bütün olarak test edilmesi", "Test Uzmanı", "Otomatik test paketi", "Tüm kritik yollar"],
        ["Performans Testi", "Sistem yük altında beklenen performansı karşılıyor mu?", "Geliştirici + Uzman", "k6, Lighthouse", "10.000 eş zamanlı kullanıcı"],
        ["Güvenlik Testi", "OWASP Top 10 güvenlik açıklarının taranması", "Geliştirici + Uzman", "Snyk, OWASP ZAP", "Tüm API yüzeyleri"],
      ]
    ),
    ...blank(1),
    h2("8.2 Test Planı — Kritik Senaryolar"),
    p("Aşağıdaki test senaryoları, kullanıcı hikayeleriyle birebir eşleştirilmiş kabul kriterlerine göre hazırlanmıştır:"),
    ...blank(1),
    table(
      ["Test Kodu", "Senaryo", "Ön Koşul", "Beklenen Sonuç", "Sonuç Türü"],
      [900, 2800, 1800, 2800, 1060],
      [
        ["TC-01", "Geçerli e-posta ve şifreyle kayıt", "Kullanıcı kayıt formunu doldurdu", "Hesap oluşturuldu; doğrulama e-postası gönderildi", "Siyah Kutu"],
        ["TC-02", "Geçersiz e-posta formatıyla kayıt girişimi", "Kullanıcı hatalı e-posta girdi", "Anlamlı hata mesajı; kayıt yapılmadı", "Siyah Kutu"],
        ["TC-03", "Kurs arama — filtre uygulaması", "Kullanıcı giriş yapmış durumda", "Filtreye uyan kurslar listesi; süre ve seviye görünür", "Siyah Kutu"],
        ["TC-04", "Video dersin kaldığı yerden devamı", "Kullanıcı dersi yarıda bıraktı; tekrar giriş yaptı", "Tam bırakılan saniyeden devam", "Entegrasyon"],
        ["TC-05", "Kurs tamamlama → sertifika üretimi", "Tüm dersler ve quizler tamamlandı", "Sertifika PDF oluşturuldu; QR kodu çalışır; LinkedIn butonu aktif", "Entegrasyon"],
        ["TC-06", "Yetkisiz kullanıcının korumalı API'ye erişim", "Token yok veya süresi geçmiş", "401 Unauthorized yanıtı; kullanıcı verisi açığa çıkmaz", "Güvenlik"],
        ["TC-07", "Eş zamanlı 1.000 kullanıcı video izleme", "Yük testi ortamı hazır", "P95 yanıt süresi < 200ms; video başlatma < 3sn", "Performans"],
        ["TC-08", "SQL enjeksiyon denemesi — giriş formu", "Kötü niyetli SQL girdisi", "Girdi sanitize edildi; hata fırlatılmadı; veri açığa çıkmadı", "Güvenlik"],
        ["TC-09", "Rozet kazanma — 7 gün serisi", "Kullanıcı 7 gün üst üste ders tamamladı", "Rozet kazanıldı; bildirim gönderildi; profilde görünür", "Birim + Entegr."],
        ["TC-10", "LinkedIn paylaşım butonu işlevi", "Kullanıcı sertifika ekranında", "LinkedIn OAuth akışı başlıyor; sertifika profil sayfasına ekleniyor", "Siyah Kutu"],
      ]
    ),
    ...blank(1),
    h2("8.3 Hata Sınıflandırması ve Önceliklendirme"),
    table(
      ["Hata Seviyesi", "Tanım", "Çözüm Süresi", "Örnekler"],
      [1500, 2800, 1800, 3260],
      [
        [{text:"KRİTİK",fill:C.redBg,color:C.red,bold:true}, "Sistem kullanılamaz; veri kaybı; güvenlik açığı", "< 4 saat", "Giriş yapılamıyor; sertifika oluşmuyor; SQL enjeksiyon açığı"],
        [{text:"YÜKSEK",fill:C.amberBg,color:C.amber,bold:true}, "Ana işlev çalışmıyor; geçici çözüm yok", "< 24 saat", "Video yüklenmiyor; quiz sonucu kaydedilmiyor"],
        [{text:"ORTA",fill:"FEF9C3"}, "İşlev kısmen çalışıyor; geçici çözüm var", "< 3 iş günü", "Arama sonuçları yavaş; bildirim gecikiyor"],
        [{text:"DÜŞÜK",fill:C.greenBg,color:C.green}, "Küçük kullanılabilirlik sorunu; kozmetik", "Bir sonraki sprint", "Yazım hatası; renk tutarsızlığı; animasyon sorunu"],
      ]
    ),
    ...blank(1),
    h2("8.4 Kabul Kriterleri"),
    p("Sistemin canlıya alınabilmesi için aşağıdaki kabul kriterleri karşılanmalıdır:"),
    ...blank(1),
    bullet("Tüm KRİTİK ve YÜKSEK öncelikli hatalar kapatılmış olmalı."),
    bullet("Birim test kapsamı en az %80 olmalı."),
    bullet("Tüm kullanıcı hikayeleri (US-01'den US-08'e) UAT testinde onaylanmış olmalı."),
    bullet("Lighthouse performans skoru en az 85 olmalı."),
    bullet("OWASP Top 10 güvenlik taraması temiz çıkmış olmalı."),
    bullet("Staging ortamında 48 saat kesintisiz çalışma sağlanmış olmalı."),
  ];
}

function bakim() {
  return [
    pageBreak(),
    h1("9. Yazılım Bakımı"),
    p("Kullanıma alınmış programın değiştirilmesi olarak tanımlanan yazılım bakımı, SkillUp'in uzun vadeli sürdürülebilirliği için kritik öneme sahiptir. Bakım yönetimi; değişim sürecinin planlanması ve gerçeklenmesi ile ilgilidir. Sistemler çevrelerine sıkı sıkıya bağlı olduğundan, kullanım ortamı değiştikçe bakım zorunlu hâle gelir."),
    ...blank(1),
    h2("9.1 Bakım Türleri"),
    p("Yazılım bakımı üç temel türde gerçekleştirilecektir:"),
    ...blank(1),
    table(
      ["Bakım Türü", "Tanım", "SkillUp Örnekleri", "Beklenen Oran"],
      [2000, 2800, 2800, 1760],
      [
        [{text:"İyileştirme Bakımı\n(Perfective)",bold:true}, "Sistemi gereksinimleri daha etkili karşılamak için geliştirme", "YZ öneri algoritması iyileştirme; quiz formatı zenginleştirme; yeni rozet türleri ekleme", {text:"%65",fill:C.greenBg,color:C.green,bold:true}],
        [{text:"Uyarlama Bakımı\n(Adaptive)",bold:true}, "Sistemi yeni gereksinimlere uyarlamak için değiştirme", "Yeni mobil OS versiyonlarına uyum; KVKK değişikliklerine uyum; yeni LinkedIn API sürümüne geçiş", {text:"%18",fill:C.amberBg,color:C.amber,bold:true}],
        [{text:"Düzeltici Bakım\n(Corrective)",bold:true}, "Eksiklikleri gereksinimlerine uygun şekilde düzeltme", "Hata raporlarından gelen bug düzeltmeleri; performans sorunlarının giderilmesi", {text:"%17",fill:C.redBg,color:C.red,bold:true}],
      ]
    ),
    ...blank(1),
    h2("9.2 Bakım Maliyetleri"),
    p("Yazılım bakım maliyetleri, sistemin geliştirilme maliyetiyle doğru orantılı olarak artma eğilimindedir. SkillUp için bakım maliyet projeksiyonu:"),
    ...blank(1),
    table(
      ["Dönem", "Aylık Bakım Maliyeti", "Yıllık Toplam", "Açıklama"],
      [1800, 2200, 2200, 3160],
      [
        ["1. Yıl (Faz 1 sonrası)", "25.000 TL", "300.000 TL", "1 geliştirici + altyapı; düzeltici bakım ağırlıklı"],
        ["2. Yıl", "42.000 TL", "504.000 TL", "Büyüyen ekip; iyileştirme bakımı ağırlıklı; yeni özellikler"],
        ["3. Yıl", "65.000 TL", "780.000 TL", "Kurumsal müşteri özellikleri; ölçekleme; topluluk modülü"],
      ]
    ),
    ...blank(1),
    h2("9.3 Bakım Yönetimi Planı"),
    p("Kaliteli bir bakım süreci için aşağıdaki süreçler uygulanacaktır:"),
    ...blank(1),
    bullet("Kapsamlı Dokümantasyon: Tüm modüller için kod yorumları, API dokümantasyonu ve mimari kararlar kayıt altına alınacak. Bakım personelinin uygulamaya yabancı olma riski bu yolla azaltılacak."),
    bullet("Yapı Kalitesi Koruma: Sürekli refactoring kültürü; teknik borç takibi; her sprint'te %10 kapasite teknik borç giderime ayrılacak. Sürekli değişimden kaynaklanan yapı bozulması önlenecek."),
    bullet("Değişim Yönetimi: Her değişiklik isteği (change request) etki analiziyle birlikte değerlendirilecek; karmaşıklık artışı izlenecek."),
    bullet("İzleme ve Alarm Sistemi: Sentry (hata takibi) + Datadog (performans izleme) ile 7/24 sistem sağlığı izlenecek; kritik alarmlar SMS ve Slack bildirimiyle iletilecek."),
    bullet("Versiyon Yönetimi: Semantik versiyonlama (major.minor.patch); her production deploy için changelog tutulacak; 6 aylık versiyon destek döngüsü."),
    ...blank(1),
    h2("9.4 Sistem Dokümantasyonu"),
    table(
      ["Doküman Türü", "İçerik", "Güncellenme Sıklığı", "Sorumlu"],
      [2000, 3400, 2000, 1960],
      [
        ["API Referans Dokümantasyonu", "Tüm endpoint'ler, parametreler, örnek istek/yanıtlar", "Her API değişikliğinde", "Geliştirici"],
        ["Mimari Karar Kayıtları (ADR)", "Önemli teknoloji ve tasarım kararları + gerekçeleri", "Her büyük kararda", "Teknik Lider"],
        ["Kullanıcı Kılavuzu", "Son kullanıcı için özellik açıklamaları ve ekran görüntüleri", "Her yeni özellikte", "PM + UI/UX"],
        ["Eğitmen Kılavuzu", "İçerik yükleme, kurs oluşturma, panel kullanımı", "Faz 2 lansmanında", "İçerik Koordinatörü"],
        ["Altyapı Playbook", "Sunucu kurulumu, ölçekleme prosedürleri, kriz müdahale", "Her altyapı değişikliğinde", "Geliştirici"],
      ]
    ),
  ];
}

module.exports = { tasarim, gerceklestirim, testVeDogrulama, bakim };
