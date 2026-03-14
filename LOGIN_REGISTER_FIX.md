# Login ve Register Düğmesi Hata Ayıklama - Tam Rehber

## Neler Düzeltildi

### 1. **Login.tsx Güncellemesi**
- `handleLogin` fonksiyonuna detaylı hata yönetimi eklendi
- `console.log()` statements ile her adım takip ediliyor
- Error handling'de `setAuthLoading(false)` eklendi (button bağlanma sorunu çözüldü)
- Validation başarısız olunca da `setAuthLoading(false)` eklendi

**Önemli:** Daha önce `finally` block'ta `setAuthLoading(false)` yapılıyordu ama early return'de çalışmıyordu!

### 2. **Register.tsx Güncellemesi**
- `handleRegister` fonksiyonunda aynı sorunlar çözüldü
- Validation başarısızlığında button release edildi
- Detaylı logging eklendi

### 3. **API Client Logging**
- `login()` ve `register()` fonksiyonlarında console logs eklendi
- API endpoint, status, response body tümü logged olur

## Beklenen Konsol Çıktısı

### Başarılı Login Durumunda:
```
[LOGIN] Button pressed, starting login...
[LOGIN] Making API call with: { email: 'test@example.com' }
[API] LOGIN: Sending request to http://localhost:3000/api/v1/auth/login
[API] LOGIN: Response status 200
[API] LOGIN: Response body: { success: true, data: { user: {...}, accessToken: '...', ... } }
[LOGIN] getMe call succeeded
[LOGIN] Tokens stored
[LOGIN] Navigating to dashboard
```

### Hata Durumunda:
```
[LOGIN] Button pressed, starting login...
[LOGIN] Making API call with: { email: 'test@example.com' }
[API] LOGIN: Sending request to http://localhost:3000/api/v1/auth/login
[API] LOGIN: Error: Error: fetch failed
```

## Sorun Giderme

### Senaryo 1: Düğme hiç tepki vermiyor
**Olası nedenler:**
1. CustomButton `disabled` prop olması
2. handleLogin event'i attach edilmemiş

**Çözüm:**
- Konsola `[LOGIN] Button pressed...` yazıyor mu? Kontrol et
- Yazıyorsa: API çağrısına dek geldi
- Yazmıyorsa: Button tıklanmıyor

### Senaryo 2: API çağrısı yapılmıyor
**Olası nedenler:**
1. Validation failed
2. Email/password yanlış format

**Çözüm:**
- Console'da `[LOGIN] Validation failed` var mı?
- `[LOGIN] Making API call...` var mı?

### Senaryo 3: API timeout oluyor
**Olası nedenler:**
1. Backend çalışmıyor
2. Firewall/Network sorunu
3. API_BASE_URL yanlış

**Çözüm:**
```bash
# Kontrol et:
curl http://localhost:3000/health

# Web'de test et:
fetch('http://localhost:3000/health').then(r => r.json()).then(console.log)
```

### Senaryo 4: Backend "Invalid credentials" döndürüyor
**Olası nedenler:**
1. Test kullanıcısı yok
2. Email/password yanlış

**Çözüm:**
- Backend database'de test@example.com varsa?
- Password doğru mu? (Test1234)

## Test Adımları

### 1. Backend Hazırla
```bash
cd backend
npm install
npm run migrate  # Database migrate et
npm run seed     # Test datası ekle (seed script yoksa manuel ekle)
npm run dev
```

### 2. Test Kullanıcısı Oluştur (Prisma Studio)
```bash
cd backend
npx prisma studio
# Şuraya git: User tablosu
# Yeni user ekle:
# - email: test@example.com
# - passwordHash: $2a$10$... (bcrypt hash of "Test1234")
# - role: job_seeker
# - isActive: true
```

### 3. Mobile App Başlat
```bash
cd mobile
npm start
# Seçin: w (Web) veya i (iOS) veya a (Android)
```

### 4. Giriş Dene
- Email: test@example.com
- Password: Test1234

### 5. Console'u Kontrol Et
- F12 → Console tab
- Tüm [LOGIN] loglarını kontrol et

## Hızlı Kontrol Listesi

- [ ] Backend çalışıyor (`npm run dev`)
- [ ] Database bağlı (`DATABASE_URL` doğru)
- [ ] Test kullanıcısı var (test@example.com)
- [ ] Health endpoint çalışıyor (`http://localhost:3000/health`)
- [ ] Mobile app başlıyor (`npm start`)
- [ ] Console açık (F12)
- [ ] Geçerli credential gir (test@example.com / Test1234)
- [ ] [LOGIN] loglarını kontrol et

## Eğer Hala Sorun Varsa

1. Terminal'de "npm run dev" çalıştır
2. Ayrı terminal'de "npm start" çalıştır
3. Chrome DevTools'u aç (F12)
4. Console tab'ında logları gözle
5. Sorunun tam mesajını oku
6. Network tab'da HTTP request'i kontrol et
