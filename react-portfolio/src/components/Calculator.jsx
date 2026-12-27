import { useState } from 'react';
import './Calculator.css';

const keys = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+'];
const labels = { '/': '÷', '*': '×', '-': '−' };
const names = { '/': 'divide', '*': 'multiply', '-': 'subtract', '+': 'add', '=': 'equals', '.': 'point' };

function Calculator() {
  const [result, setResult] = useState('');

  const press = (key) => {
    if (key !== '=') {
      setResult((result === 'Error' ? '' : result) + key);
      return;
    }
    if (!result) return;
    try {
      // Safe to eval: the expression can only contain the keys above
      const value = (0, eval)(result);
      setResult(Number.isFinite(value) ? String(value) : 'Error');
    } catch {
      setResult('Error');
    }
  };

  return (
    <div className="calculator">
      <output aria-label="Result">{result || '0'}</output>
      <div className="calculator-buttons">
        <button type="button" className="clear" onClick={() => setResult('')}>Clear</button>
        {keys.map((key) => (
          <button
            type="button"
            key={key}
            aria-label={names[key]}
            className={key === '=' ? 'equals' : /\d|\./.test(key) ? undefined : 'op'}
            onClick={() => press(key)}
          >
            {labels[key] ?? key}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
