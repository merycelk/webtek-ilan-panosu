// form.js: başvuru formunun gönderilmesini yönetir.
// Gerçekte bir yere gönderilmez (sunucumuz yok); yalnızca ileti gösterilir.

const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (olay) => {
  // Varsayılan davranış: sayfa yenilenir. Bunu durduruyoruz.
  olay.preventDefault();

  // Buraya geldiysek tarayıcı required, type="email", type="url" ve
  // pattern kurallarını zaten denetledi; hatalı formda submit olayı hiç oluşmaz.
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();
});

// Kullanıcı formu yeniden doldurmaya başlayınca eski ileti silinsin.
form.addEventListener("input", () => {
  ileti.textContent = "";
});
