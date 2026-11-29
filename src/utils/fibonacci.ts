/**
 * Helper matematis untuk kalkulasi deret Fibonacci.
 * 
 * Aturan Deret Fibonacci Standar:
 * F(1) = 1 (Klik ke-1)
 * F(2) = 1 (Klik ke-2)
 * F(3) = 2 (Klik ke-3)
 * F(4) = 3 (Klik ke-4)
 * F(5) = 5 (Klik ke-5)
 * F(6) = 8 (Klik ke-6)
 * F(7) = 13 (Klik ke-7)
 * F(8) = 21 (Klik ke-8)
 * F(9) = 34 (Klik ke-9)
 * F(10) = 55 (Klik ke-10)
 * 
 * CATATAN PENTING:
 * Sesuai persyaratan, fungsi ini TIDAK MENGGUNAKAN array angka yang di-hardcode.
 * Nilai dihitung murni secara matematis / logika iteratif O(n) dengan memori O(1).
 */

/**
 * Menghitung bilangan Fibonacci ke-n secara matematis tanpa array hardcode.
 *
 * @param n - Indeks urutan Fibonacci / jumlah klik (n >= 0)
 * @returns Bilangan Fibonacci ke-n
 */
export function calculateFibonacci(n: number): number {
  if (n <= 0) {
    return 0;
  }
  if (n === 1 || n === 2) {
    return 1;
  }

  // Menghitung menggunakan variabel akumulator tanpa array yang di-hardcode
  let a = 1; // F(1)
  let b = 1; // F(2)

  for (let i = 3; i <= n; i++) {
    const next = a + b; // F(i) = F(i-1) + F(i-2)
    a = b;
    b = next;
  }

  return b;
}

/**
 * Menghasilkan deskripsi rumus dan penjabaran matematis langkah saat ini.
 *
 * @param step - Langkah / indeks klik saat ini
 * @returns String penjelasan matematis
 */
export function getFibonacciFormula(step: number): string {
  if (step <= 0) {
    return 'Belum ada klik. Tekan tombol untuk memulai deret.';
  }
  if (step === 1) {
    return 'F(1) = 1 (Nilai basis awal pertama)';
  }
  if (step === 2) {
    return 'F(2) = 1 (Nilai basis awal kedua)';
  }

  const fPrev2 = calculateFibonacci(step - 2);
  const fPrev1 = calculateFibonacci(step - 1);
  const current = calculateFibonacci(step);

  return `F(${step}) = F(${step - 1}) + F(${step - 2}) = ${fPrev1} + ${fPrev2} = ${current}`;
}
