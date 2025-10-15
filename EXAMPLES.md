# MCP Kullanım Örnekleri

Bu dosya, GitHub PR Reviewer MCP sunucusunun Claude Desktop'ta nasıl kullanılacağına dair pratik örnekler içerir.

## 📋 Temel Kullanım Örnekleri

### 1. PR Genel İncelemesi

**Claude'a şunu yazın:**
```
Bu PR'ı detaylı incele: https://github.com/microsoft/vscode/pull/198234
```

**Beklenen çıktı:**
- PR başlığı ve açıklaması
- İstatistikler (eklenen/silinen satırlar, dosya sayısı)
- Mevcut review'lar ve yorumlar
- Branch bilgileri

### 2. Kod Değişikliklerini İnceleme

**Claude'a şunu yazın:**
```
Şu PR'daki kod değişikliklerini göster: https://github.com/facebook/react/pull/28123
```

**Ne alırsınız:**
- Tüm dosyalardaki diff'ler
- Eklenen ve silinen kod satırları
- Syntax highlighting ile formatlı gösterim

### 3. Değiştirilen Dosyaları Listeleme

**Claude'a şunu yazın:**
```
Bu PR'da hangi dosyalar değişmiş: https://github.com/nodejs/node/pull/45678
```

**Çıktı:**
- Dosya adları ve durumları (modified, added, deleted)
- Her dosya için satır istatistikleri
- Dosya bazında değişiklik özeti

## 🔍 Gelişmiş Kullanım Senaryoları

### Code Review Yapma

**Senaryo:** Büyük bir PR'ı adım adım incelemek

```
1. Önce bu PR'ın genel bilgilerini ver: [PR_URL]
2. En çok değişiklik yapılan dosyaları listele
3. Bu dosyanın diff'ini detaylı göster: [dosya_adı]
4. Bu değişikliklerde potansiyel problemleri analiz et
```

### Birden Fazla PR Karşılaştırması

```
Bu iki PR'ı karşılaştır:
- PR 1: [URL1] 
- PR 2: [URL2]

Hangi PR daha az risk içeriyor?
```

### PR Status Takibi

```
Bu PR'ın review durumunu kontrol et: [PR_URL]
Approved mi? Hangi reviewer'lar yorum yapmış?
```

## 🎯 Pratik Komut Örnekleri

### Kısa Komutlar
```
PR incele: [URL]
Diff göster: [URL]  
Dosyalar: [URL]
```

### Detaylı Komutlar
```
Bu PR'ı kod kalitesi açısından değerlendir: [URL]
Şu PR'daki güvenlik açıklarını kontrol et: [URL]
Bu PR'ın test coverage'ını analiz et: [URL]
```

## ⚡ Hızlı Referans

### Desteklenen URL Formatları
- ✅ `https://github.com/owner/repo/pull/123`
- ✅ `http://github.com/owner/repo/pull/123`
- ❌ `github.com/owner/repo/pull/123` (protokol eksik)

### Yaygın Hatalar ve Çözümleri

**Hata:** "Geçersiz GitHub PR URL'i"
**Çözüm:** URL'nin tam formatını kullanın (https:// ile başlayan)

**Hata:** "GitHub API hatası: 404"
**Çözüm:** 
- PR'ın var olduğunu kontrol edin
- Private repo ise GitHub token gerekebilir

**Hata:** "Rate limit exceeded"
**Çözüm:** 
- GitHub token ekleyin
- Birkaç dakika bekleyin

## 🔧 Claude Desktop Entegrasyonu

### MCP Komutlarını Kullanma

Claude otomatik olarak MCP araçlarını kullanır, özel komut gerekmez:

```
✅ Doğru: "Bu PR'ı incele: [URL]"
❌ Yanlış: "/mcp github_pr_review [URL]"
```

### Sonuçları İşleme

Claude'un verdiği PR analizini daha da geliştirebilirsiniz:

```
Yukarıdaki PR analizine dayanarak:
1. Hangi kısımlar daha dikkatli incelenmeli?
2. Potansiyel bug'lar neler olabilir?
3. Performance etkisi var mı?
```

## 📊 Örnek Çıktı Formatları

### PR Review Raporu
```
📋 Pull Request Review Raporu

## Genel Bilgiler
- Başlık: Add new authentication method
- Durum: 🟢 Açık
- Yazar: @developer-name
- Oluşturulma: 15.10.2025
- Branch: feature/auth → main

## İstatistikler
- ➕ Eklenen satır: 156
- ➖ Silinen satır: 23
- 📁 Değiştirilen dosya: 8
- 💬 Yorum sayısı: 12
- 📝 Review sayısı: 3
- ✅ Commit sayısı: 7
```

### Dosya Listesi
```
📁 Pull Request Dosyaları

Toplam 8 dosya değişti:

- src/auth/AuthService.ts (added)
  - ➕ 89 / ➖ 0 satır
  - Değişiklik: 89 satır

- src/auth/types.ts (modified)
  - ➕ 12 / ➖ 3 satır
  - Değişiklik: 15 satır
```

Bu örnekleri kullanarak MCP sunucunuzdan maksimum verim alabilirsiniz!