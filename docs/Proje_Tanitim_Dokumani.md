# TASKFLOW - Proje Tanıtım Dokümanı

## 1. Projenin Amacı
TASKFLOW, bir yazılım ekibinin görevlerini, sorumluluklarını ve önceliklerini tek merkezden yönetebilmesi için Node.js ve Express.js kullanılarak geliştirilmiş RESTful Görev ve Proje Yönetim Sistemi API projesidir.

## 2. Sistem Özellikleri
- CRUD İşlemleri: Görev ekleme (POST), listeleme (GET), detay görüntüleme (GET /:id), güncelleme (PUT /:id) ve silme (DELETE /:id).
- Logger Middleware: Tüm API isteklerini zaman damgası, HTTP metodu ve endpoint bilgisiyle konsola ve access.log dosyasına kaydeder.
- İleri Seviye Özellikler: Durum/öncelik filtreleme, arama, sayfalama, doğrulama (Validation) ve raporlama servisleri.
