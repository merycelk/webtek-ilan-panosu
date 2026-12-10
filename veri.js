// veri.js: ilanları getirir. Sayfayla ilgili hiçbir şey bilmez.
export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);

  // TAMAMLAYIN 1 (5. adımdan taşındı): 404 gibi durumlarda fetch hata FIRLATMAZ,
  // yalnızca yanit.ok false olur. Bu yüzden hatayı kendimiz fırlatıyoruz.
  if (!yanit.ok) {
    throw new Error("HTTP " + yanit.status);
  }

  // TAMAMLAYIN 2 (5. adımdan taşındı): gövdeyi JSON olarak okuyup döndürüyoruz.
  // json() da bir Promise döndürür; çağıran taraf await ile bekler.
  return await yanit.json();
}
