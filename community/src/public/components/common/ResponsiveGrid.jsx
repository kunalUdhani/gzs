import React from 'react';
import './ResponsiveGrid.css';

export default function ResponsiveGrid({ left, right }) {
  return (
    <div className="responsive-grid">
      <div className="grid-left">{left}</div>
      <aside className="grid-right">{right}</aside>
    </div>
  );
}
