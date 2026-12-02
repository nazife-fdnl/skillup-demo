# SkillUp — Kişisel Gelişim ve Sertifika Platformu

Kullanıcıların kurslara katılıp ilerlemesini takip edebildiği ve sertifika kazanabildiği bir kişisel gelişim platformunun tanıtım (demo) sitesi.

## İçerik

- `index.html`, `css/`, `js/` — platformun etkileşimli demo arayüzü
- `generate_report.js`, `report_sections_*.js` — proje fizibilite raporunu Word belgesi olarak üreten Node.js betikleri (`docx`)
- `generate_pptx.js` — proje sunumunu PowerPoint olarak üreten betik (`pptxgenjs`)

## Çalıştırma

Demo site için `index.html` dosyasını tarayıcıda açmanız yeterli.

Raporu ve sunumu üretmek için:

```bash
npm install
node generate_report.js
node generate_pptx.js
```

---
Geliştiren: Nazife Fidanol
