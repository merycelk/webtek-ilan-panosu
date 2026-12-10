# Staj ve İş İlanı Panosu

**Hazırlayan:** Meryem Çelik
**Site adresi:** https://merycelk.github.io/webtek-ilan-panosu/

ISE-201 Web Teknolojileri dersi dönem ödevi. Bölüme gelen staj ve iş ilanlarını tek sayfada gösteren, alana göre süzülebilen ve başvuru formu olan bir site. Sunucu yok; yalnızca HTML, CSS ve JavaScript.

## Adımlar

- **Adım 0:** GitHub'da `webtek-ilan-panosu` deposunu açtım, bilgisayarıma klonladım, yalnızca başlığı olan bir `index.html` gönderdim ve GitHub Pages'i açtım.

- **Adım 1:** Sayfanın iskeletini `header`, `nav`, `main`, `section` ve `footer` öğeleriyle kurdum. Menüdeki bağlantılar `#` ile bölümlere gidiyor.

- **Adım 2:** Başvuru formunu ekledim. Zorunluluk için `required`, e-posta ve adres için `type="email"`, `type="url"`, telefon için `pattern="05[0-9]{9}"` kullandım. `form.js` ile `preventDefault()` çağırıp sayfanın yenilenmesini engelledim.

- **Adım 3:** `stil.css` dosyasında renkleri CSS değişkenleriyle tanımladım. Tonum 23; ana renk `hsl(var(--ton) 60% 35%)` ile bu tondan üretiliyor.

- **Adım 4:** İlan listesini `repeat(auto-fit, minmax(280px, 1fr))` ile Grid yaptım. Telefonda tek, geniş ekranda üç sütun oluyor.

- **Adım 5:** `app.js` içinde yanıt başarısızsa durum koduyla hata fırlattım ve gövdeyi `await yanit.json()` ile okudum. `ilanlar.json` dosyasına 9 ve 10 numaralı iki hayali ilan ekledim.

- **Adım 6:** Alan seçim kutusu ve arama kutusu ekledim. İkisi `filter` zinciriyle birlikte çalışıyor; sonuç kalmazsa durum `bos` oluyor.

- **Adım 7:** Her karta "Listeme ekle / Listemden çıkar" düğmesi koydum. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak saklanıyor. Tıklamaları `#ilanlar` üzerinde tek dinleyiciyle (olay delegasyonu) yakaladım.

- **Adım 8:** Veriyi getiren kodu `veri.js` modülüne taşıdım, `export` / `import` ile bağladım ve betiği `type="module"` yaptım.

## Yapay zekâ kullanımı

Ödevimi yaparken Claude yapay zekâ aracından yardım alarak kodları yazmaya çalıştım. Yazdığım kodlarda karşılaştığım hataları bulup düzeltmek ve GitHub işlemlerinde destek almak için Claude'dan yararlandım. Her adımda kodları okuyup ne işe yaradıklarını anlamaya çalıştıktan sonra GitHub'a yükledim. Ayrıca "Deneyin" kutularındaki işlemleri tarayıcıda tek tek kendim yaptım.
