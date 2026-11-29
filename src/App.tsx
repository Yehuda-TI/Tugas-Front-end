import React from 'react';
import { FibonacciCounter } from './components/FibonacciCounter';
import './App.css';

export const App: React.FC = () => {
  return (
    <main className="app-container">
      <FibonacciCounter />
      <footer className="app-footer">
        <p>
          Dikembangkan dengan <strong>React</strong> + <strong>TypeScript</strong> murni.
          Dihitung dengan rumus rekursi matematis tanpa array hardcode.
        </p>
      </footer>
    </main>
  );
};

export default App;
