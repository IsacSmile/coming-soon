import { useRef, useEffect, useState } from 'react';
import './GlitchText.css';

/**
 * GlitchText
 *
 * Props:
 *  children       – text content to display
 *  speed          – animation speed multiplier (default: 1)
 *  enableShadows  – show red/cyan colour shadows (default: true)
 *  enableOnHover  – only glitch on mouse-over (default: false)
 *  className      – extra class names for the wrapper
 */
const GlitchText = ({
  children,
  speed = 1,
  enableShadows = true,
  enableOnHover = false,
  className = '',
}) => {
  const textRef = useRef(null);
  const [textContent, setTextContent] = useState('');

  // Extract the plain-text string so data-text is never "[object Object]"
  useEffect(() => {
    if (textRef.current) {
      setTextContent(textRef.current.textContent);
    }
  }, [children]);

  const inlineStyles = {
    '--after-duration': `${speed * 3}s`,
    '--before-duration': `${speed * 2}s`,
    '--after-shadow': enableShadows ? '-5px 0 red' : 'none',
    '--before-shadow': enableShadows ? '5px 0 cyan' : 'none',
  };

  const hoverClass = enableOnHover ? 'enable-on-hover' : '';

  return (
    <div
      className={`glitch ${hoverClass} ${className}`.trim()}
      style={inlineStyles}
      data-text={textContent}
    >
      <span ref={textRef}>{children}</span>
    </div>
  );
};

export default GlitchText;