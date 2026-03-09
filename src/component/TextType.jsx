import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './TextType.css';

/**
 * TextType — ReactBits-style typewriter component
 *
 * Props:
 *  text             – array of strings to cycle through
 *  typingSpeed      – ms per character while typing   (default: 75)
 *  pauseDuration    – ms to pause at end of word      (default: 1500)
 *  deletingSpeed    – ms per character while deleting (default: 50)
 *  cursorChar       – cursor character                (default: '|')
 *  showCursor       – show/hide cursor                (default: true)
 *  cursorBlinkDuration – cursor blink period in s     (default: 0.5)
 *  className        – extra class names
 *  style            – inline styles
 */
const TextType = ({
  text = ['Welcome'],
  typingSpeed = 75,
  pauseDuration = 1500,
  deletingSpeed = 50,
  cursorChar = '|',
  showCursor = true,
  cursorBlinkDuration = 0.5,
  className = '',
  style = {},
}) => {
  const displayRef = useRef(null);
  const cursorRef = useRef(null);
  const timelineRef = useRef(null);
  const stateRef = useRef({
    wordIndex: 0,
    charIndex: 0,
    isDeleting: false,
  });

  useEffect(() => {
    // Cursor blink
    if (showCursor && cursorRef.current) {
      timelineRef.current = gsap.to(cursorRef.current, {
        opacity: 0,
        repeat: -1,
        yoyo: true,
        duration: cursorBlinkDuration / 2,
        ease: 'steps(1)',
      });
    }

    const tick = () => {
      const { wordIndex, charIndex, isDeleting } = stateRef.current;
      const fullWord = text[wordIndex % text.length];

      if (!displayRef.current) return;

      if (isDeleting) {
        const next = charIndex - 1;
        displayRef.current.textContent = fullWord.substring(0, next);
        stateRef.current.charIndex = next;

        if (next <= 0) {
          stateRef.current.isDeleting = false;
          stateRef.current.wordIndex = (wordIndex + 1) % text.length;
          setTimeout(tick, typingSpeed);
        } else {
          setTimeout(tick, deletingSpeed);
        }
      } else {
        const next = charIndex + 1;
        displayRef.current.textContent = fullWord.substring(0, next);
        stateRef.current.charIndex = next;

        if (next >= fullWord.length) {
          stateRef.current.isDeleting = true;
          setTimeout(tick, pauseDuration);
        } else {
          setTimeout(tick, typingSpeed);
        }
      }
    };

    const startTimer = setTimeout(tick, typingSpeed);

    return () => {
      clearTimeout(startTimer);
      if (timelineRef.current) timelineRef.current.kill();
    };
  }, [text, typingSpeed, pauseDuration, deletingSpeed, cursorBlinkDuration, showCursor]);

  return (
    <span className={`text-type ${className}`} style={style}>
      <span ref={displayRef} className="text-type__display" />
      {showCursor && (
        <span ref={cursorRef} className="text-type__cursor" aria-hidden="true">
          {cursorChar}
        </span>
      )}
    </span>
  );
};

export default TextType;