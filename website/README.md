# 🎮 NeoSnapHub

Modern Roblox script paylaşım sitesi - Saf HTML/CSS/JS

## 🚀 Özellikler

- ✨ Modern ve cool tasarım
- 📋 Script kopyalama
- 🔑 Key kopyalama
- 🔒 Gelişmiş Lua Obfuscator (Kırılması zor!)
- 📱 Responsive tasarım
- 🎨 Gradient animasyonlar
- 🚀 Saf HTML - Kurulum gerektirmez!

## 📦 Kullanım

Sadece `index.html` dosyasını tarayıcıda açın!

## 🌐 Vercel'e Deploy

1. GitHub'a push edin
2. Vercel'de projeyi import edin
3. Deploy butonuna tıklayın

## 📝 Script Ekleme

`scripts/data.js` dosyasındaki `scripts` array'ine yeni scriptlerinizi ekleyin:

```javascript
{
  id: 4,
  title: 'Script İsmi',
  description: 'Açıklama',
  author: 'Yazar',
  views: '1,000',
  code: `-- Lua kodunuz`,
  key: 'KEY-2024'
}
```

## 📁 Klasör Yapısı

```
├── index.html          # Ana sayfa
├── style.css           # Tasarım
├── app.js              # Ana fonksiyonlar
└── scripts/
    ├── data.js         # Scriptleriniz
    ├── obfuscator.js   # Gelişmiş obfuscator
    ├── example-esp.lua # Örnek ESP script
    └── example-farm.lua # Örnek Farm script
```

## 🔒 Obfuscator Özellikleri

- String encoding (Base64 + Hex + Char array)
- Sayı obfuscation
- Değişken ismi karıştırma
- Control flow obfuscation
- Junk code injection
- Wrapper protection

## 🎨 Tema

Mor-mavi gradient temalı, modern ve cool bir görünüm.
