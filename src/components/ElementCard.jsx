import React from 'react';

export default function ElementCard({ element, active, onClick, onMouseEnter, onMouseLeave }) {
  const categoryColor = `var(--group-${element.category})`;

  const cardStyle = {
    '--element-color': categoryColor,
    gridRow: element.period,
    gridColumn: element.group,
  };

  return (
    <div 
      className={`element-card ${active ? 'active' : ''}`}
      style={cardStyle}
      onClick={() => onClick(element)}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <span className="element-number">{element.number}</span>
      <span className="element-symbol">{element.symbol}</span>
      <span className="element-name">{element.name}</span>
      <span className="element-mass">{element.mass}</span>
    </div>
  );
}
