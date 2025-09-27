import React from 'react';

/**
 * ColorfulText
 * Props:
 *  - text  (string) required
 *  - color (string) optional CSS color (hex, rgb(), or color name). default: '#000'
 *  - className (string) optional extra classes
 *  - style (object) optional extra inline styles
 */
export default function ColorfulText({ text, color = '#000', className = '', style = {} }) {
  const combinedStyle = { color, ...style };
  return (
    <span style={combinedStyle} className={className}>
      {text}
    </span>
  );
}
