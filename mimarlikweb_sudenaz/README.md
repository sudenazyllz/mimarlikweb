# Hafta 7 – Mimarlık Ofisi Web Sitesi
**Proje:** Anıl Özdemir Mimarlık  
**Öğrenci:** Sudenaz Yıldız

## Bu Hafta Yapılanlar

Bu hafta, mimarlık ofisinin iletişim formundan gelen müşteri bilgilerinin JavaScript kullanılarak yönetilmesi üzerinde çalışılmıştır. Form aracılığıyla alınan verilerin nesne yapısında tutulması, JSON formatına dönüştürülmesi ve localStorage kullanılarak tarayıcıda saklanması sağlanmıştır.

### 1. Müşteri Verilerinin JavaScript Nesnesine Dönüştürülmesi
- İletişim formundan alınan ad, e-posta, telefon, proje türü ve mesaj bilgileri JavaScript nesnesi içerisinde bir araya getirilmiştir.
- Her müşteriye ait bilgiler tek bir nesne içerisinde düzenli şekilde tutulmuştur.
- Nesne oluşturulurken özellik ve değer yapısı kullanılmıştır.

### 2. Müşteri Verilerinin Array İçerisinde Tutulması
- Birden fazla müşteri kaydının saklanabilmesi için Array yapısı kullanılmıştır.
- Yeni müşteri bilgileri push metodu ile mevcut müşteri dizisine eklenmiştir.
- Böylece her yeni form gönderiminde önceki kayıtlar korunarak yeni kayıtlar listeye dahil edilmiştir.

### 3. JSON ve localStorage Kullanımı
- JSON.stringify() metodu kullanılarak JavaScript nesne ve dizileri JSON metin formatına dönüştürülmüştür.
- localStorage.setItem() metodu ile müşteri kayıtları tarayıcının yerel depolama alanına kaydedilmiştir.
- localStorage.getItem() metodu ile daha önce kaydedilen veriler alınmıştır.
- JSON.parse() metodu ile JSON formatındaki veriler tekrar JavaScript dizisine dönüştürülmüştür.
- Daha önce kayıt bulunmadığı durumlarda boş dizi oluşturmak için || [] kullanılmıştır.
- Sayfa yenilendiğinde kayıtların korunup korunmadığı test edilmiştir.

### 4. CRUD İşlemlerinin Uygulanması
Müşteri verilerinin yönetimi için CRUD mantığı üzerinde çalışılmıştır.

- **Ekleme:** İletişim formundan gelen yeni müşteri bilgilerinin nesneye dönüştürülmesi ve push() metodu ile müşteri dizisine eklenmesi sağlanmıştır.
- **Okuma:** localStorage içerisinde kayıtlı müşteri verileri getItem() ve JSON.parse() kullanılarak okunmuştur.
- **Güncelleme:** musteriGuncelle() fonksiyonu oluşturularak müşterinin ad, e-posta, telefon, proje türü veya mesaj gibi farklı özelliklerinin güncellenebilmesi sağlanmıştır. Güncelleme işleminde dinamik özellik erişimi kullanılmıştır.
- **Silme:** musteriSil() fonksiyonu oluşturulmuş ve splice() metodu kullanılarak seçilen müşteri kaydının diziden silinmesi sağlanmıştır.

### 5. JavaScript Fonksiyonları ve Test İşlemleri
- Müşteri silme ve güncelleme işlemleri için fonksiyonlar oluşturulmuştur.
- Fonksiyonlarda parametre kullanımı ve koşul kontrolü uygulanmıştır.
- Güncelleme işleminde geçersiz müşteri indeksini kontrol etmek için if koşulu kullanılmıştır.
- console.log() ile işlemlerin sonuçları tarayıcının geliştirici araçları (Developer Tools) üzerinden kontrol edilmiştir.
- İletişim formu üzerinden farklı müşteri bilgileri gönderilerek kayıt işlemi test edilmiştir.
- Birden fazla müşteri kaydının saklanması, okunması, silinmesi ve güncellenmesi denenmiştir.
- Tarayıcının Application sekmesindeki Local Storage alanından kayıtların tutulduğu kontrol edilmiştir.

### 6. Veri Yönetiminin Proje Yapısına Uygunluğu
- Veri yönetimi, tek mimarın çalıştığı mimarlık ofisinin iletişim taleplerini takip edebilmesi amacıyla geliştirilmiştir.
- Müşteri kayıtlarının ziyaretçilere açık bir liste şeklinde gösterilmesi tercih edilmemiştir.
- Veri işlemleri JavaScript fonksiyonları üzerinden gerçekleştirilmiş ve testler geliştirici konsolunda yapılmıştır.

## Kullanılan Teknolojiler ve Yöntemler

- HTML
- CSS
- JavaScript
- JavaScript Object (Nesne)
- JavaScript Array (Dizi)
- JavaScript Functions (Fonksiyonlar)
- JSON
- JSON.stringi1fy()
- JSON.parse()
- Local Storage
- localStorage.setItem()
- localStorage.getItem()
- Array push() metodu
- Array splice() metodu
- Dinamik özellik erişimi
- Browser Developer Tools (Console ve Application)

## Genel olarak

7.hafta kapsamında mimarlık ofisinin iletişim formundan gelen müşteri bilgilerinin JavaScript ile yönetilmesi üzerine çalışıldı. Müşteri verilerinin nesne ve dizi yapılarında tutulması, JSON formatında dönüştürülmesi ve localStorage kullanılarak tarayıcıda saklanması gerçekleştirildi.

Ayrıca CRUD mantığının ekleme, okuma, güncelleme ve silme işlemleri uygulanarak test edildi. Böylece web sitesinin iletişim formuna temel düzeyde veri yönetimi işlevi kazandırıldı.
