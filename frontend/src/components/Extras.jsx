import React from 'react';
import { Toaster } from 'sonner';
import { FireflyField } from './ui/firefly-field';
import EasterEggs from './EasterEggs';
import CookieConsent from './CookieConsent';
import Terminal from './Terminal';
import BootIntro from './BootIntro';
import CursorFx from './CursorFx';
import RouteWipe from './RouteWipe';
import { useFancy } from '../lib/fancy';

export default function Extras() {
  const fancy = useFancy();
  return (
    <>
      <FireflyField className="z-0" />
      <Toaster theme="dark" position="top-center" />
      <CookieConsent />
      <EasterEggs />
      <Terminal />
      <BootIntro />
      {fancy && (
        <>
          <CursorFx />
          <RouteWipe />
        </>
      )}
    </>
  );
}
