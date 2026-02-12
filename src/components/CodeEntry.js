import React, { useState, useRef } from 'react';
import './CodeEntry.css';

function CodeEntry({ onSubmit }) {
  const [code, setCode] = useState(['', '', '', '']);
  const inputRefs = [useRef(), useRef(), useRef(), useRef()];

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);

    if (value && index < 3) {
      inputRefs[index + 1].current.focus();
    }

    if (newCode.every(digit => digit !== '') && index === 3) {
      onSubmit(newCode.join(''));
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  return (
    <div className="code-entry">
      <div className="hearts">
        <span className="heart">💕</span>
        <span className="heart">💖</span>
        <span className="heart">💗</span>
      </div>
      <h1>Love Letters 2026</h1>
      <p>Enter your secret code</p>
      <div className="code-inputs">
        {code.map((digit, index) => (
          <input
            key={index}
            ref={inputRefs[index]}
            type="text"
            inputMode="numeric"
            maxLength="1"
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="code-digit"
          />
        ))}
      </div>
    </div>
  );
}

export default CodeEntry;
