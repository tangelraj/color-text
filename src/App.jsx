import React, { useState } from 'react';
import ColorfulText from './ColorfulText';
import './index.css';

export default function App() {
  const [text, setText] = useState('Hello, Colorful World!');
  const [color, setColor] = useState('#ff4500'); // default hex

  return (
    <div className="container">
      <h1>ColorfulText Demo</h1>

      {/* Usage of the component */}
      <ColorfulText text={text} color={color} className="demoText" />

      {/* Controls */}
      <div className="controls">
        <label>
          Edit text:{' '}
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
          />
        </label>

        <label style={{ marginLeft: 12 }}>
          Pick color:{' '}
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            aria-label="Choose color"
          />
        </label>
      </div>

      <p className="hint">The <code>color</code> prop accepts hex, rgb(), rgba(), or color names.</p>
    </div>
  );
}
