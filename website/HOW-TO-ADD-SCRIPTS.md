# 📝 Script Ekleme Rehberi

## Hızlı Başlangıç

`scripts/data.js` dosyasını aç ve `scripts` array'ine yeni script ekle.

## Script Formatı

```javascript
{
    id: 4,                              // Benzersiz numara
    title: 'Script İsmi',               // Script başlığı
    description: 'Kısa açıklama',       // Script açıklaması
    author: 'Yazar İsmi',               // Script yazarı
    views: 1234,                        // Görüntülenme sayısı (SAYI olarak, virgül yok!)
    hasKey: true,                       // true = Keyli, false = Keysiz
    code: `-- Lua kodunuz buraya
print("Hello World")`,                  // Script kodu (backtick içinde)
    key: 'SCRIPT-KEY-2024'              // Key (keysiz ise boş string: '')
}
```

## Örnek: Keyli Script

```javascript
{
    id: 4,
    title: 'Premium Auto Farm',
    description: 'Advanced farming with anti-ban',
    author: 'NeoSnap',
    views: 50000,                       // ⚠️ Sayı olarak yaz (tırnak yok!)
    hasKey: true,
    code: `-- Premium Auto Farm
local key = "PREMIUM-2024"
print("Premium script loaded!")`,
    key: 'PREMIUM-2024'
}
```

## Örnek: Keysiz Script

```javascript
{
    id: 5,
    title: 'Free ESP',
    description: 'Basic ESP for all players',
    author: 'NeoSnap',
    views: 25000,                       // ⚠️ Sayı olarak yaz (tırnak yok!)
    hasKey: false,
    code: `-- Free ESP
print("Free ESP loaded!")`,
    key: ''
}
```

## Önemli Notlar

1. ✅ Her script'in benzersiz bir `id` numarası olmalı
2. ✅ `hasKey: true` ise mutlaka `key` değeri gir
3. ✅ `hasKey: false` ise `key: ''` boş bırak
4. ✅ Lua kodunu backtick (\`) içine yaz
5. ✅ Virgülleri unutma!

## Badge Sistemi

- 🔑 **KEYED** - Pembe badge (hasKey: true)
- 🔓 **KEYLESS** - Yeşil badge (hasKey: false)

## Dosya Yapısı

```
scripts/
├── data.js              ← Scriptlerinizi buraya ekleyin
├── obfuscator.js        ← Obfuscator kodu
├── example-esp.lua      ← Örnek script dosyası
└── example-farm.lua     ← Örnek script dosyası
```

## Script Ekleme Adımları

1. `scripts/data.js` dosyasını aç
2. `scripts` array'inin sonuna yeni script ekle
3. Virgülleri kontrol et
4. Sayfayı yenile
5. Script otomatik olarak görünecek!

## Hata Ayıklama

Eğer scriptler görünmüyorsa:
- Tarayıcı konsolunu aç (F12)
- Syntax hatası var mı kontrol et
- Virgülleri kontrol et
- `id` numaralarının benzersiz olduğundan emin ol
