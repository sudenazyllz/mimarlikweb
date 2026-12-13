/*iletisim formu*/
const form = document.getElementById("iletisimForm");

form.addEventListener("submit", function(event) {

   
    event.preventDefault();

   
    const ad = document.getElementById("ad").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefon = document.getElementById("telefon").value.trim();
    const projeTipi = document.getElementById("proje-tipi").value;
    const mesaj = document.getElementById("mesaj").value.trim();

    
    if (ad === "" || email === "" || telefon === "" || projeTipi === "" || mesaj === "") {
        alert("Lütfen tüm alanları doldurunuz!");
        return;
    }

    
    if (!email.includes("@") || !email.includes(".")) {
        alert("Lütfen geçerli bir e-posta adresi giriniz!");
        return;
    }

    
    const telefonNumarasi = telefon.replace(/\D/g, "");

    if (telefonNumarasi.length < 10 || telefonNumarasi.length > 15) {
        alert("Lütfen geçerli bir telefon numarası giriniz!");
        return;
    }
    // musteri nesne
    const musteri = {
        ad: ad,
        email: email,
        telefon: telefon,
        projeTipi: projeTipi,
        mesaj: mesaj
    };

    let musteriler = JSON.parse(localStorage.getItem("musteriler")) || [];

    musteriler.push(musteri);

    localStorage.setItem("musteriler", JSON.stringify(musteriler));

    console.log(musteriler);

    alert("Mesajınız başarıyla gönderildi!");

    form.reset();

    alert("Mesajınız başarıyla gönderildi!");

    form.reset();

});

function musteriSil(index) {

    let musteriler = JSON.parse(localStorage.getItem("musteriler")) || [];

    musteriler.splice(index, 1);

    localStorage.setItem("musteriler", JSON.stringify(musteriler));

    console.log("Müşteri silindi:", musteriler);
}

function musteriGuncelle(index, ozellik, yeniDeger) {

    let musteriler = JSON.parse(localStorage.getItem("musteriler")) || [];

    if (index < 0 || index >= musteriler.length) {
        console.log("Müşteri bulunamadı!");
        return;
    }

    musteriler[index][ozellik] = yeniDeger;

    localStorage.setItem("musteriler", JSON.stringify(musteriler));

    console.log("Müşteri güncellendi:", musteriler);
}