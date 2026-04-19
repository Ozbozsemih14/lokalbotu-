# MVP Spec
## LokalBotu - İlk Sürüm

---

## MVP Hedefi

Tek bir restorana özel, çalışan bir chatbot. Demo olarak kullanılabilir, ilk müşteriye gösterilebilir.

## MVP'de Olacaklar

### 1. Chatbot Arayüzü
- Temiz, sade chat ekranı
- Restoran logosu ve adı üstte
- Mesaj gönder / al
- Mobil uyumlu (müşteriler telefondan kullanır)

### 2. AI Yanıtlar
- Menü soruları ("Ne var?", "Fiyatlar nedir?")
- Çalışma saatleri
- Adres ve konum
- Rezervasyon alma (bilgi toplama, onay vermez)
- Genel sorular

### 3. İşletme Bilgisi Sistemi
- Her işletme için bir config dosyası
- İçinde: isim, menü, fiyatlar, saat, adres, özel bilgiler
- Bot bu bilgiye göre cevap verir

### 4. Deploy
- Vercel'de yayında
- Her işletme için ayrı URL: `lokalbotu.vercel.app/[restoran-adi]`

## MVP'de Olmayacaklar

- Admin paneli (manuel config)
- Ödeme sistemi
- Kayıt / giriş
- Analitik
- Çoklu dil

## Kullanıcı Akışı

```
Müşteri linke girer
→ "Merhaba! Ben [Restoran Adı]'nın asistanıyım" mesajı gelir
→ Müşteri soru yazar
→ Bot cevap verir
→ Konuşma devam eder
```

## Teknik Gereksinimler

- Next.js App Router
- Claude API (claude-haiku-4-5 - hızlı ve ucuz)
- Tailwind CSS
- Vercel deployment
- JSON config dosyası (her restoran için)

## Demo Restoran

MVP için "Demo Restoran" adında örnek bir işletme oluşturulacak. Gerçekmiş gibi dolu içerikle.

## Başarı Kriteri

Demo linki paylaşıldığında, karşıdaki kişi "bu bizim için de işe yarar" desin.
