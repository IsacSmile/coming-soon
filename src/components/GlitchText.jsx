import React, { useState } from 'react';

export default function GlitchText({ text = 'THRINE MEDIA', speed = 45, className = '' }) {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);

  const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?/0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const triggerGlitch = () => {
    if (isGlitching) return;
    setIsGlitching(true);
    let iterations = 0;

    const interval = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iterations) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iterations >= text.length) {
        clearInterval(interval);
        setDisplayText(text);
        setIsGlitching(false);
      }

      iterations += 1 / 2;
    }, speed);
  };

  return (
    <span
      className={`glitch-text-wrapper ${isGlitching ? 'glitching' : ''} ${className}`}
      onMouseEnter={triggerGlitch}
      data-text={text}
      style={{
        position: 'relative',
        display: 'inline-block',
        color: '#8D0707',
        fontFamily: '"Space Mono", "Fira Code", "JetBrains Mono", Consolas, monospace',
        fontWeight: 900,
        fontSize: '0.92rem',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        userSelect: 'none',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        textRendering: 'optimizeLegibility'
      }}
    >
      <span className="glitch-text-main">{displayText}</span>
      <span className="glitch-layer glitch-red" aria-hidden="true">{displayText}</span>
      <span className="glitch-layer glitch-cyan" aria-hidden="true">{displayText}</span>
    </span>
  );
}
