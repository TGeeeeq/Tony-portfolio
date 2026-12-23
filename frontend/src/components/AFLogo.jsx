import React from 'react';

// Monogram cut by the same seam as the hero: solid A, outlined F
export default function AFLogo({ size = 34, className = '' }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={className} aria-hidden="true">
      <path d="M2 33 12.6 7h5.1L16 21.2h-4.4l2.7-8.6L9.4 24.9h6.2L14.6 33h-1l-.1-3.9H7.9L6.4 33z" fill="currentColor" />
      <path d="M22.3 7H38v4.3H26.2l-.9 6.8h10.2v4.2H24.8L23.5 33H19z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}
