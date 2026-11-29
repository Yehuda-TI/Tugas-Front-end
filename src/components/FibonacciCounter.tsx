import React, { useState } from 'react';
import { calculateFibonacci, getFibonacciFormula } from '../utils/fibonacci';

/**
 * Interface definisi props jika dibutuhkan di masa mendatang
 */
export interface FibonacciCounterProps {
  initialIndex?: number;
}

export const FibonacciCounter: React.FC<FibonacciCounterProps> = ({ initialIndex = 0 }) => {
  // 1. Menggunakan useState untuk mengelola state index klik dan angka Fibonacci saat ini
  const [clickCount, setClickCount] = useState<number>(initialIndex);
  const [currentFib, setCurrentFib] = useState<number>(() => calculateFibonacci(initialIndex));
  
  // State dinamis untuk menyimpan riwayat interaksi pengguna (bukan hardcoded array)
  const [history, setHistory] = useState<number[]>(() => 
    initialIndex > 0 ? [calculateFibonacci(initialIndex)] : []
  );

  /**
   * Handler onClick untuk memicu peralihan ke bilangan Fibonacci berikutnya.
   * Dihitung secara matematis menggunakan fungsi helper tanpa hardcoded array.
   */
  const handleNextClick = (): void => {
    const nextCount: number = clickCount + 1;
    // Panggil fungsi helper matematis terpisah
    const nextFibNumber: number = calculateFibonacci(nextCount);

    // Update state React
    setClickCount(nextCount);
    setCurrentFib(nextFibNumber);
    setHistory((prevHistory: number[]) => [...prevHistory, nextFibNumber]);
  };

  /**
   * Handler onClick untuk mereset counter kembali ke kondisi awal.
   */
  const handleReset = (): void => {
    setClickCount(0);
    setCurrentFib(0);
    setHistory([]);
  };

  // Penjelasan rumus matematis untuk langkah saat ini
  const formulaExplanation: string = getFibonacciFormula(clickCount);

  return (
    <div className="fibonacci-card">
      <div className="card-header">
        <span className="badge">Tugas React.js &amp; TypeScript</span>
        <h1 className="title">Fibonacci Counter</h1>
        <p className="subtitle">
          Kalkulasi deret Fibonacci dinamis secara matematis tanpa array hardcode
        </p>
      </div>

      {/* Tampilan Utama Angka Fibonacci */}
      <div className="display-section">
        <div className="display-label">
          {clickCount === 0 ? 'Status Awal' : `Klik ke-${clickCount}`}
        </div>
        <div className="number-display" key={clickCount}>
          {currentFib}
        </div>
        <div className="formula-box">
          <span className="formula-label">Rumus Logika:</span>
          <code className="formula-text">{formulaExplanation}</code>
        </div>
      </div>

      {/* Tombol Interaksi (onClick Handler) */}
      <div className="actions-section">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleNextClick}
          aria-label="Lanjut ke bilangan Fibonacci berikutnya"
        >
          <svg
            className="btn-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          Next Fibonacci
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleReset}
          disabled={clickCount === 0}
          aria-label="Kembalikan counter ke awal"
        >
          <svg
            className="btn-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Reset
        </button>
      </div>

      {/* Riwayat Deret yang Dihasilkan Pengguna */}
      {history.length > 0 && (
        <div className="history-section">
          <h2 className="history-title">Riwayat Klik yang Dihasilkan:</h2>
          <div className="history-chips">
            {history.map((value: number, index: number) => (
              <span
                key={`${index}-${value}`}
                className={`history-chip ${index === history.length - 1 ? 'chip-active' : ''}`}
                title={`Klik ke-${index + 1}: ${value}`}
              >
                <small className="chip-step">#{index + 1}</small>
                <strong>{value}</strong>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Tabel Verifikasi Spesifikasi (1 s/d 10) */}
      <div className="spec-section">
        <h3 className="spec-title">Tabel Verifikasi Target Spesifikasi:</h3>
        <div className="spec-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((stepNumber: number) => {
            const expectedValue: number = calculateFibonacci(stepNumber);
            const isCurrent: boolean = clickCount === stepNumber;
            const isPassed: boolean = clickCount >= stepNumber;

            return (
              <div
                key={stepNumber}
                className={`spec-item ${isCurrent ? 'spec-active' : ''} ${isPassed ? 'spec-passed' : ''}`}
              >
                <span className="spec-step">Klik {stepNumber}</span>
                <span className="spec-val">&rarr; {expectedValue}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
