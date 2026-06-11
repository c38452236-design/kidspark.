import React, { useState } from 'react';

export default function Kidspark() {
  const [xp, setXp] = useState(0);
  const [msg, setMsg] = useState('Kidspark: Ready to Learn?');

  const updateProgress = (isCorrect) => {
    if (isCorrect) {
      setXp(xp + 10);
      setMsg('Excellent! Keep it up! 🌟');
    } else {
      setMsg('Oops! Try again, champ! 😅');
    }
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Kidspark App</h1>
      <p>Current XP: {xp}</p>
      <h3>{msg}</h3>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button onClick={() => updateProgress(true)}>Math (Correct)</button>
        <button onClick={() => updateProgress(false)}>Science (Wrong)</button>
      </div>
    </div>
  );
  }
