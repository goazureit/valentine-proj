import React, { useState } from 'react';
import CodeEntry from './components/CodeEntry';
import LetterEnvelope from './components/LetterEnvelope';
import letters from './letters/index';
import './App.css';

function App() {
  const [unlockedLetter, setUnlockedLetter] = useState(null);

  const handleCodeSubmit = (code) => {
    const letter = letters[code];
    if (letter) {
      setUnlockedLetter(letter);
    } else {
      alert('Hmm, that code doesn\'t match any letters... Try again! 💕');
    }
  };

  const handleClose = () => {
    setUnlockedLetter(null);
  };

  return (
    <div className="app">
      {!unlockedLetter ? (
        <CodeEntry onSubmit={handleCodeSubmit} />
      ) : (
        <LetterEnvelope letter={unlockedLetter} onClose={handleClose} />
      )}
    </div>
  );
}

export default App;
