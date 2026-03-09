import GlitchText from './component/GlitchText';
import TextType from './component/TextType';


import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="hero">
        <GlitchText
          speed={1}
          enableShadows
          enableOnHover={false}
        >
          Thrine Media
        </GlitchText>

        <div className="subtitle">
          <TextType
            text={[
              'Deploying Soon...',
              'Worth the wait, Hiring Soon...',
            ]}
            typingSpeed={100}
            pauseDuration={1000}
            deletingSpeed={100}
            cursorChar="_"
            showCursor={true}
          />
        </div>
      </div>
    </div>
  );
}

export default App;