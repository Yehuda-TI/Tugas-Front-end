# Fibonacci Counter (React.js + TypeScript)

Aplikasi kalkulator deret Fibonacci interaktif yang dibangun menggunakan **React.js** dan **TypeScript** dengan pengetikan tipe ketat (*strict typing*).

---

## 🎯 Fitur & Pemenuhan Persyaratan

1. **State Management**: Menggunakan React hook `useState` untuk mengelola indeks/jumlah klik (`clickCount`), nilai angka Fibonacci saat ini (`currentFib`), dan riwayat langkah.
2. **Event Handling**: Menggunakan handler `onClick` pada tombol utama untuk menghitung dan menampilkan bilangan Fibonacci berikutnya.
3. **Kesesuaian Urutan (Fibonacci Sequence)**:
   - Klik ke-1 $\rightarrow$ 1
   - Klik ke-2 $\rightarrow$ 1
   - Klik ke-3 $\rightarrow$ 2
   - Klik ke-4 $\rightarrow$ 3
   - Klik ke-5 $\rightarrow$ 5
   - Klik ke-6 $\rightarrow$ 8
   - Klik ke-7 $\rightarrow$ 13
   - Klik ke-8 $\rightarrow$ 21
   - Klik ke-9 $\rightarrow$ 34
   - Klik ke-10 $\rightarrow$ 55
4. **Tanpa Array Hardcode**: Tidak ada list/array konstanta bilangan Fibonacci yang di-hardcode.
5. **Fungsi Matematis Terpisah**: Fungsi helper logika/matematis terpisah `calculateFibonacci(n: number): number` di `src/utils/fibonacci.ts` menggunakan kalkulasi iteratif $O(n)$ dengan memori $O(1)$.
6. **Antarmuka Rapi & Modern**:
   - Angka Fibonacci ditampilkan dengan ukuran besar dan kontras tinggi.
   - Tombol **Next Fibonacci** untuk melangkah ke angka berikutnya.
   - Tombol **Reset** untuk kembali ke kondisi awal (0).
   - Kotak penjelasan rumus aktif ($F(n) = F(n-1) + F(n-2)$).
   - Chip visualisasi riwayat klik.
   - Tabel verifikasi target klik 1 s/d 10.

---

## 🚀 Cara Menjalankan Project

1. Buka terminal pada direktori project ini:
   ```bash
   cd "project front-end new"
   ```

2. Install dependency:
   ```bash
   npm install
   ```

3. Jalankan server development:
   ```bash
   npm run dev
   ```

4. Buka tautan lokal yang ditampilkan di terminal (biasanya `http://localhost:5173`) di browser Anda.
