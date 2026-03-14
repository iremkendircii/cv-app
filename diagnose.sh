#!/bin/bash

# Hızlı Tanı Betiği

echo "=== Recruitment Platform - Hızlı Tanı ==="
echo ""

echo "1. Backend API Kontrol Ediliyor..."
curl -s http://localhost:3000/health | jq . || echo "HATA: Backend çalışmıyor veya yanıt vermiyor"
echo ""

echo "2. Database Kontrol Ediliyor..."
if [ -f ".env" ]; then
  grep "DATABASE_URL" backend/.env
else
  echo "HATA: .env dosyası yok"
fi
echo ""

echo "3. Port 3000 Dinleniyor mi?"
netstat -an | grep 3000 || echo "HATA: Port 3000'de hiçbir şey çalışmıyor"
echo ""

echo "4. Mobile App Kontrol Ediliyor..."
if [ -f "mobile/package.json" ]; then
  echo "✓ Mobile app var"
else
  echo "HATA: Mobile app yok"
fi
echo ""

echo "5. Node Modules Kontrol Ediliyor..."
echo "Backend: $(test -d backend/node_modules && echo '✓ Kurulu' || echo 'HATA: Kurulmamış')"
echo "Mobile: $(test -d mobile/node_modules && echo '✓ Kurulu' || echo 'HATA: Kurulmamış')"
echo ""

echo "=== Sonuç ==="
echo "Lütfen yukarıdaki hataları düzelt ve şu komutu çalıştır:"
echo "Backend için: cd backend && npm run dev"
echo "Mobile için: cd mobile && npm start"
