# 🍽️ #MakanMinumSampaiBersih — Edge Vision AI (4-Kelas) & Streak Tracker

Aplikasi web berbasis **Edge AI (TensorFlow.js + Service Worker)** yang berjalan **100% offline** di browser HP untuk memverifikasi kebersihan piring dan gelas setelah makan tanpa perlu login (*zero-friction*), dilengkapi edukasi dampak pangan lokal (*Offline RAG*) dan pelacak rekor pribadi (*Streak*).

## 🔗 Tautan Proyek
* **Live Web App (Offline / PWA):** https://if111id.github.io/makan-minum-sampai-bersih/
* **Kode Sumber (GitHub):** https://github.com/IF111ID/makan-minum-sampai-bersih



## 🎯 Latar Belakang & Masalah Lokal
Sampah sisa makanan di Indonesia menyebabkan kerugian ekonomi Rp 213–551 triliun per tahun. Kampanye konvensional sering gagal mengubah kebiasaan karena terasa menggurui dan merepotkan. Aplikasi ini membantu pengguna mengecek piring dan gelas setelah makan secara instan di perangkat masing-masing.

## 🧪 Riwayat Iterasi Eksperimen (V1 → V2)
* **Eksperimen V1 (Baseline 2-Kelas):** Hanya membedakan `Bersih` vs `Masih Bersisa`. Saat diuji dengan gelas berisi air, sistem memberi saran *"simpan di wadah tertutup atau hangatkan kembali"* yang tidak relevan untuk minuman.
* **Eksperimen V2 (Arsitektur 4-Kelas):** Dipecah menjadi `Makan Bersih`, `Makan Bersisa`, `Minum Bersih`, dan `Minum Bersisa` disertai basis edukasi *Offline RAG* yang disesuaikan per kategori.

## 📊 Hasil Pengujian *Eval-Set* (50 Kasus Uji Nyata)
* **Total Kasus Uji:** 50 foto (mencakup ke-4 kelas serta berbagai kondisi pencahayaan dan *edge cases*)
* **Jumlah Lulus:** **43 / 50**
* **Skor Akurasi Akhir:** **86,0%**

| No | Kasus Uji (*Test Case*) | Target Seharusnya | Hasil Prediksi AI (V2) | Status |
| :--- | :--- | :--- | :--- | :--- |
| **1–45** | *Rekap 45 kasus uji pertama (39 Lulus, 6 Gagal)* | Variasi 4 Kelas | 39 Benar, 6 Keliru | **39 / 45** |
| **46** | Piring putih kosong dengan remah kecil, daun tipis, garpu & pisau | Makan Bersih | **Makan Bersih (99%)** | ✅ Lulus |
| **47** | Tumpukan piring putih bekas makan dengan noda saus cokelat & alat makan | Makan Bersih | **Makan Bersih (95%)** | ✅ Lulus |
| **48** | Piring bergaris berisi tusuk sate dengan sisa potongan daging sate | Makan Bersisa | **Makan Bersih (96%)** | ❌ Gagal (*False Negative*) |
| **49** | Piring makan dengan sisa nasi, udang, kerang & lauk berkuah | Makan Bersisa | **Makan Masih Bersisa (97%)** | ✅ Lulus |
| **50** | Piring putih bekas makan dengan sedikit sisa sayur & sambal di pinggir | Makan Bersih | **Makan Bersih (72%)** | ✅ Lulus |

## 🔍 Analisis Kegagalan (*Error Analysis*) & Rencana V3
Dari 50 kasus uji nyata (akurasi **86,0%**), 7 kegagalan teridentifikasi pada kondisi batas (*edge cases*):
1. Rendahnya kontras air putih bening di gelas plastik transparan (No. 27).
2. Pantulan cahaya pada dasar gelas kaca tebal & silau sudut atas (No. 9 & 13).
3. Noda saus merah/kuning pekat yang menyebar luas di piring putih (No. 18 & 25).
4. Objek mangkuk kecil saus di atas piring yang terbaca sebagai cangkir minuman dengan keyakinan rendah 56% (No. 40).
5. Tusuk sate khas lokal yang bentuk garis lurusnya menyerupai tulang/sendok pada piring bersih (No. 48).

**Rencana Iterasi V3:** Menambah dataset kuliner lokal Indonesia (seperti sate dan sambal) serta menerapkan ambang batas keyakinan (*confidence threshold* < 70%) agar sistem meminta pengguna memotret ulang dari sudut yang lebih jelas.
