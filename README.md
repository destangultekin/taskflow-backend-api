# TASKFLOW - Görev ve Proje Yönetim Sistemi API

Node.js ve Express.js ile geliştirilmiş Görev ve Proje Yönetim Sistemi REST API uygulamasıdır.

## Kurulum ve Çalıştırma
1. Klasöre girin: cd taskflow-backend-api
2. Paketleri yükleyin: npm install
3. Sunucuyu başlatın: npm start (http://localhost:3000)

## Temel Endpointler
- GET /tasks : Tüm görevleri listeler
- GET /tasks/:id : Görev detayını getirir
- POST /tasks : Yeni görev oluşturur
- PUT /tasks/:id : Görev günceller
- DELETE /tasks/:id : Görev siler
- GET /reports/summary : Genel sistem özeti raporu
