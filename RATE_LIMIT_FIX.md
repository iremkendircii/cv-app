# 🐛 Hata Bulundu: Rate Limiting Engeli

## Sorun
**HTTP 429 (Too Many Requests)** hatası alınıyor.

Loglar:
```
[API] LOGIN: Response status 429
[API] LOGIN: Response body: {success: false, error: {...}}
```

## Sebep
Backend'de `authLimiter` çok sıkı ayarlanmış:
- Maksimum 5 giriş denemesi per 15 dakika
- Çalışan deneme sayısını aştıktan sonra 15 dakika timeout

## Çözüm Uygulandı ✅

### 1. Rate Limiter Ayarlandı
**File:** `backend/src/middleware/rateLimiter.ts`

**Değişiklikler:**
```typescript
// BEFORE
windowMs: 15 * 60 * 1000  // 15 minutes
max: 5                      // 5 attempts

// AFTER (Test için rahat ayarlar)
windowMs: 1 * 60 * 1000   // 1 minute
max: 20                     // 20 attempts
```

### 2. Hata Mesajları İyileştirildi
**File:** `mobile/api/client.ts`

Artık hata mesajları daha detaylı:
```typescript
// Hata detaylarını backend'den al
const errorMsg = body?.error?.message || body?.message || 'Giriş başarısız';
throw new Error(errorMsg);
```

## İleri Adımlar

### 1. Backend'i Yeniden Başlat
```bash
cd backend
npm run dev
```

### 2. Test Kullanıcısını Kontrol Et
```bash
cd backend
npx prisma studio
# User tablosuna git ve kontrol et:
# - test@example.com var mı?
# - Password doğru mu?
# - isActive = true mi?
```

Yoksa seed script'i çalıştır:
```bash
npm run seed
```

### 3. Yeniden Test Et
1. Browser yenile (Cmd+R veya Ctrl+Shift+R)
2. Email: `test@example.com`
3. Password: `Test1234`
4. "Giriş yap" tıkla
5. Console'daki logları kontrol et

## Beklenen Sonuç

### Başarılı Login
```
[LOGIN] Button pressed, starting login...
[API] LOGIN: Sending request to http://localhost:3000/api/v1/auth/login
[API] LOGIN: Response status 200
[API] LOGIN: Response body: { success: true, data: { ... } }
[LOGIN] Tokens stored
[LOGIN] Navigating to dashboard
```

### Hala Sorun varsa
1. Rate limit message görebildiğiz mi?
   - Evet → `npm run dev` ile backend restart et
   - Hayır → Backend logs'unu kontrol et

2. 429 hata devam ediyor mu?
   - Evet → Browser cache temizle (Ctrl+Shift+Delete)
   - Hayır → Test başarılı

3. Başka hata var mı?
   - "Invalid credentials" → Test kullanıcısı yok, seed çalıştır
   - "User not found" → Email yanlış, kontrol et
   - Timeout → Backend çalışmıyor, logs kontrol et
