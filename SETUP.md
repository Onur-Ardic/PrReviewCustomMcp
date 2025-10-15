# MCP Kurulum Rehberi

Bu rehber, GitHub PR Reviewer MCP sunucusunu Claude Desktop'ta adım adım kurmanızı sağlar.

## 🎯 Hızlı Kurulum

### 1. Ön Koşullar
- [ ] Node.js 18+ yüklü
- [ ] Claude Desktop yüklü
- [ ] GitHub hesabı mevcut

### 2. Proje Kurulumu

```bash
# Bağımlılıkları yükle
npm install

# Projeyi derle
npm run build

# Test et (opsiyonel)
npm start
```

### 3. GitHub Token (Önerilen)

1. https://github.com/settings/tokens adresine git
2. "Generate new token (classic)" tıkla
3. Bu izinleri seç:
   - [x] `repo` - Repository access
   - [x] `read:org` - Read organization data
4. Token'ı kopyala ve sakla

### 4. Claude Desktop Konfigürasyonu

#### Windows Kullanıcıları:
```cmd
notepad %APPDATA%\Claude\claude_desktop_config.json
```

#### macOS Kullanıcıları:
```bash
nano ~/Library/Application\ Support/Claude/claude_desktop_config.json
```

#### Konfigürasyon İçeriği:
```json
{
  "mcpServers": {
    "github-pr-reviewer": {
      "command": "node",
      "args": [
        "BURAYA_PROJE_YOLUNU_YAZ/build/index.js"
      ],
      "env": {
        "GITHUB_TOKEN": "BURAYA_TOKEN_YAZ"
      }
    }
  }
}
```

**Önemli**: 
- `BURAYA_PROJE_YOLUNU_YAZ` kısmını gerçek proje yolunuzla değiştirin
- `BURAYA_TOKEN_YAZ` kısmını GitHub token'ınızla değiştirin

#### Örnek Windows Yolu:
```json
"args": ["C:\\Users\\kullanici\\Desktop\\github-pr-reviewer-mcp\\build\\index.js"]
```

#### Örnek macOS/Linux Yolu:
```json
"args": ["/Users/kullanici/Desktop/github-pr-reviewer-mcp/build/index.js"]
```

### 5. Yeniden Başlatma
1. Claude Desktop'ı tamamen kapat
2. Tekrar aç
3. Yeni bir sohbet başlat

## ✅ Test Etme

Claude'da şunu yazın:
```
Bu PR'ı test için incele: https://github.com/microsoft/vscode/pull/198000
```

Eğer çalışıyorsa, detaylı bir PR raporu göreceksiniz!

## 🔧 Sorun Giderme Adımları

### Problem: "MCP sunucusu çalışmıyor"

1. **Dosya yolunu kontrol et:**
   ```bash
   # Windows
   dir "C:\tam\yol\build\index.js"
   
   # macOS/Linux  
   ls "/tam/yol/build/index.js"
   ```

2. **JSON formatını kontrol et:**
   - https://jsonlint.com/ sitesini kullan
   - Virgüllerin doğru yerinde olduğunu kontrol et

3. **Build dosyasını kontrol et:**
   ```bash
   npm run build
   ls build/  # index.js olmalı
   ```

### Problem: "GitHub API hatası"

1. **Token'ı kontrol et:**
   - GitHub'da Settings > Developer settings > Personal access tokens
   - Token'ın aktif olduğunu ve doğru izinlere sahip olduğunu kontrol et

2. **Rate limit kontrol et:**
   - Token olmadan: 60 istek/saat
   - Token ile: 5000 istek/saat

### Problem: Claude'da MCP araçları görünmüyor

1. **Konfigürasyon dosyası yeri:**
   ```bash
   # Windows
   echo %APPDATA%\Claude\claude_desktop_config.json
   
   # macOS
   echo ~/Library/Application\ Support/Claude/claude_desktop_config.json
   ```

2. **Claude Desktop'ı yeniden başlat**
3. **Yeni sohbet başlat** (eski sohbetler MCP değişiklerini görmez)

## 📋 Kurulum Kontrol Listesi

- [ ] Node.js kurulu (18+)
- [ ] Proje bağımlılıkları yüklü (`npm install`)
- [ ] Proje derlenmiş (`npm run build`)
- [ ] `build/index.js` dosyası mevcut
- [ ] GitHub token alınmış (opsiyonel ama önerilen)
- [ ] Claude Desktop konfigürasyon dosyası düzenlenmiş
- [ ] Dosya yolları doğru
- [ ] JSON formatı geçerli
- [ ] Claude Desktop yeniden başlatılmış
- [ ] Test PR ile deneme yapılmış

## 🎉 Başarılı Kurulum Sonrası

Artık Claude Desktop'ta şu komutları kullanabilirsiniz:

- `Bu PR'ı incele: [GitHub PR URL]`
- `Şu PR'ın diff'ini göster: [URL]`
- `Bu PR'da hangi dosyalar değişmiş: [URL]`

**Keyifli kullanımlar!** 🚀