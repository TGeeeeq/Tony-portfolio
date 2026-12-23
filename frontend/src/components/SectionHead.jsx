import React from 'react';

// Every section is one move of the Scholar's mate style game that runs
// through the page: 1. e4 … Qxf7#
export default function SectionHead({ label, glyph, move }) {
  return (
    <div className="sec-head">
      <span>{label}</span>
      {move && <span className="move" aria-hidden="true"><span className="glyph">{glyph}</span> {move}</span>}
    </div>
  );
}
