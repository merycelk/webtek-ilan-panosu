// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const ANAHTAR = "basvuracaklarim"; // localStorage anahtarı (Adım 7)
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// ---------- Adım 7: Başvuracaklarım listesi (localStorage) ----------

// Açılışta listeyi oku. Kayıt yoksa ya da bozuksa boş dizi kullan.
function listeyiOku() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayit) ? kayit.map(Number) : [];
  } catch {
    return [];
  }
}

let liste = listeyiOku(); // örnek: [2, 7]

// Her değişiklikte listeyi metne çevirip sakla.
function listeyiYaz() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// ---------- Dört durum ----------

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// ---------- Kart üretimi ----------

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  // Adım 7: listeye ekle / çıkar düğmesi
  const listede = liste.includes(ilan.id);
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id; // dataset'e yazılan her şey metne dönüşür: "2"
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  if (listede) li.classList.add("listede");

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(gosterilecek) {
  $("#ilanlar").replaceChildren(...gosterilecek.map(kart));
  if (gosterilecek.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${gosterilecek.length} ilan`);
}

// ---------- Adım 6: Süzgeç ve arama ----------

// İki denetimi birlikte uygular: önce alan, sonra arama metni.
function suz() {
  const secilenAlan = $("#alan").value;                          // "" = tüm alanlar
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar
    .filter((ilan) => secilenAlan === "" || ilan.alan === secilenAlan)
    .filter((ilan) =>
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan)
    );

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// ---------- Adım 7: Olay delegasyonu ----------
// Her düğmeye ayrı dinleyici yerine #ilanlar üzerinde TEK dinleyici.
// Tıklama düğmeden yukarı doğru kabarır (bubbling) ve burada yakalanır.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return; // düğme dışına tıklandı

  const id = Number(dugme.dataset.id); // "2" → 2 (yoksa includes eşleşmez)

  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id); // listeden çıkar
  } else {
    liste.push(id);                        // listeye ekle
  }

  listeyiYaz();
  sayaciGuncelle();
  suz(); // kartları yeniden çiz; düğme yazıları güncellensin
});

// ---------- Başlat ----------

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.
    ilanlar = await yanit.json();
    suz(); // 6. adımdan beri ciz yerine süzgeç fonksiyonu çağrılıyor
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
