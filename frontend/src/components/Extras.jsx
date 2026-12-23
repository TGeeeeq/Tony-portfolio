import React, { useEffect } from 'react';
import { Toaster } from './ui/sonner';
import EasterEggs from './EasterEggs';
import Terminal from './Terminal';
import BootIntro from './BootIntro';
import { replayEarly } from '../lib/early';

// Everything the first screen can do without, loaded once the page is quiet
export default function Extras() {
  useEffect(replayEarly, []);
  return (
    <>
      <Toaster theme="dark" position="top-center" />
      <EasterEggs />
      <Terminal />
      <BootIntro />
    </>
  );
}
