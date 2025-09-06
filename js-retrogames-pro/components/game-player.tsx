'use client';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    EJS_player: string;
    EJS_gameUrl: string;
    EJS_core: string;
    EJS_pathtodata: string;
    EJS_gameID?: string;
    EJS_fullscreenOnLoad?: boolean;
    EJS_startOnLoaded?: boolean;
  }
}

export default function GamePlayer({ romUrl, core }:{ romUrl:string, core:string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const s = document.createElement('script');
    // EmulatorJS loader (served from jsdelivr)
    window.EJS_player = '#emulator';
    window.EJS_gameUrl = romUrl; // should be a CORS-accessible URL
    window.EJS_core = core;
    window.EJS_pathtodata = 'https://cdn.jsdelivr.net/gh/EmulatorJS/EmulatorJS@latest/data/';
    s.src = 'https://cdn.jsdelivr.net/gh/EmulatorJS/EmulatorJS@latest/data/loader.js';
    ref.current.innerHTML = '<div id="emulator" style="width:100%;height:70vh;border-radius:12px;overflow:hidden;background:#000"></div>';
    document.body.appendChild(s);
    return () => { s.remove(); };
  }, [romUrl, core]);

  return <div ref={ref} className="card" />;
}
