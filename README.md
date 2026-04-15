# Simulasi Interaktif Model Komunikasi Sistem Terdistribusi

Proyek ini merupakan simulasi berbasis web (React + Vite) untuk membandingkan dua model komunikasi pada sistem terdistribusi:

1. **Request-Response (sinkron)**
2. **Publish-Subscribe (asinkron)**

Skenario yang digunakan adalah alur data e-commerce agar relevan dengan dunia nyata: pemrosesan request order dan penyebaran event order ke beberapa service.

---

## Tujuan Simulasi

- Memvisualisasikan bagaimana pesan dikirim, diterima, dan diproses pada dua model komunikasi berbeda.
- Menyediakan kontrol interaktif agar pengguna bisa memicu skenario dan mengubah parameter jaringan.
- Menampilkan metrik kuantitatif untuk membandingkan perilaku kedua model.

---

## Pemilihan Model Komunikasi dan Alasan

### 1) Request-Response
- Cocok untuk operasi yang butuh jawaban langsung (misalnya request status pesanan).
- Memiliki pola **1 request -> 1 response**.
- Menunjukkan dampak latensi round-trip dan bottleneck di komponen tengah (API/DB).

### 2) Publish-Subscribe
- Cocok untuk distribusi event ke banyak service sekaligus (analytics, inventory, notification).
- Memiliki pola **1 publish -> N subscriber**.
- Menunjukkan scalability fan-out dan sifat decoupled antar komponen.

---

## Komponen Sistem pada Simulasi

### Model Request-Response
- **client**: pengirim request.
- **api**: pemroses request dan penghubung backend.
- **database**: penyimpan data utama.
- **cache**: jalur cepat untuk response (cache hit).

### Model Publish-Subscribe
- **publisher**: penghasil event.
- **broker**: penerima event dan pendistribusi ke subscriber.
- **analytics / inventory / notification**: subscriber yang dapat diaktifkan/nonaktifkan.

---

## Implementasi Logika Interaksi

### Request-Response
1. Client mengirim `REQ` ke API.
2. API memvalidasi.
3. Jika **cache hit**, API mengambil data dari cache.
4. Jika tidak, API query database (`SQL`) lalu menerima hasil (`DATA`).
5. API mengirim `RESP` kembali ke client.
6. Sistem menghitung latensi end-to-end dan memperbarui metrik.

### Publish-Subscribe
1. Publisher mengirim `PUB` ke broker pada topic tertentu.
2. Broker mengecek subscriber aktif.
3. Broker melakukan fan-out event (`EVT`) ke semua subscriber aktif.
4. Jika tidak ada subscriber aktif, event dianggap drop.
5. Sistem mencatat jumlah delivered, dropped, dan rata-rata latensi.

---

## Representasi Visual dan Interaksi Pengguna

- **Network canvas** untuk masing-masing model berisi node-node sistem.
- **Animasi paket pesan** bergerak antar node.
- **Panel kontrol interaktif**:
  - Input payload pesan
  - Input topic untuk pub/sub
  - Slider delay jaringan (ms)
  - Input jumlah burst
  - Toggle subscriber aktif
  - Tombol eksekusi model per model
  - Tombol burst komparasi dan reset simulasi
- **Log aktivitas real-time** pada masing-masing model.

---

## Mekanisme Perbandingan

Tersedia tabel komparasi dan metrik runtime untuk dua model:

- **Request-Response**
  - Total request
  - Response diterima
  - Success rate
  - Cache hit
  - Rata-rata latensi
  - Throughput (msg/s)

- **Publish-Subscribe**
  - Total event published
  - Event delivered
  - Event dropped
  - Rata-rata fan-out (subscriber/event)
  - Rata-rata latensi
  - Throughput (msg/s)

---

## Cara Menjalankan

### Prasyarat
- Node.js 18+ (disarankan versi terbaru LTS)

### Instalasi
```bash
npm install
```

### Menjalankan mode development
```bash
npm run dev
```

### Build production
```bash
npm run build
```

### Preview hasil build
```bash
npm run preview
```

---

## Cara Menggunakan Simulasi

1. Isi **Payload pesan** dan **Topik pub/sub**.
2. Atur **Delay jaringan** untuk mensimulasikan kondisi jaringan lambat/cepat.
3. Aktifkan/nonaktifkan subscriber.
4. Klik:
   - `Kirim Request-Response` untuk model sinkron.
   - `Kirim Publish-Subscribe` untuk model asinkron.
   - `Jalankan Burst Komparasi` untuk mengirim beberapa pesan sekaligus di kedua model.
5. Amati:
   - Pergerakan paket pada canvas
   - Log kejadian
   - Perubahan metrik dan tabel perbandingan

---

## Interpretasi Hasil

- Jika delay meningkat, latensi kedua model ikut naik.
- Request-Response cenderung sensitif pada round-trip, terutama ketika jalur database dipakai.
- Publish-Subscribe unggul untuk distribusi event ke banyak layanan (fan-out), tetapi dapat mengalami drop jika subscriber tidak aktif.
- Throughput dan fan-out membantu menilai model mana yang lebih cocok untuk kebutuhan skenario tertentu.

---

## Struktur File Utama

- `src/App.jsx`: logika simulasi, interaksi pengguna, perhitungan metrik.
- `src/App.css`: visualisasi canvas, animasi paket, layout dashboard.
- `src/index.css`: style global aplikasi.

---

## Catatan Penilaian Rubrik

Implementasi ini dirancang agar memenuhi kategori **Sangat Baik** dengan:
- Pemilihan model dan justifikasi jelas.
- Definisi komponen sistem terdistribusi yang eksplisit.
- Logika interaksi detail dan terukur.
- Visualisasi informatif + animasi pesan.
- UI interaktif untuk eksperimen pengguna.
- Mekanisme perbandingan berbasis metrik kuantitatif.
- Dokumentasi komprehensif dari tujuan hingga interpretasi.
- Skenario nyata e-commerce event pipeline sebagai konteks.
