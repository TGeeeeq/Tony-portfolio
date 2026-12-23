import React, { useState } from 'react';
import { useLang } from '../contexts/LanguageContext';

export default function CookieConsent() {
  const { t } = useLang();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('af.consent') === null;
  });

  const decide = (value) => {
    localStorage.setItem('af.consent', value);
    if (value === 'accepted') window.__afEnableAnalytics?.();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed z-[100] inset-x-3 bottom-3 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[400px] on-carbon rounded-[6px] p-5 border border-white/20" role="region" aria-label="Cookies">
      <p className="small">{t.cookies.text}</p>
      <div className="mt-4 flex gap-2.5">
        <button type="button" onClick={() => decide('accepted')} className="btn btn-line !min-h-[44px] flex-1">{t.cookies.accept}</button>
        <button type="button" onClick={() => decide('declined')} className="btn btn-line !min-h-[44px] flex-1">{t.cookies.decline}</button>
      </div>
    </div>
  );
}
