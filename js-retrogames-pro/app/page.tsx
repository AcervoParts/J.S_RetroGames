'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import GamePlayer from '@/components/game-player';
import data from '@/data/games.json';

type Game = {
  console: string;
  title: string;
  slug: string;
  romUrl: string;
};

const CORES: Record<string,string> = Object.fromEntries(data.consoles.map(c => [c.id, c.core]));

export default function Home() {
  const [filter, setFilter] = useState<string>('all');
  const [selected, setSelected] = useState<Game | null>(null);

  const games = useMemo(() => (data.games as Game[]).filter(g => filter === 'all' ? true : g.console === filter), [filter]);

  useEffect(() => {
    if (!selected && games.length) setSelected(games[0]);
  }, [games, selected]);

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <header className="flex items-center gap-4 mb-8">
        <Image src="/icon.png" alt="J.S RetroGames" width={72} height={72} className="rounded-xl" />
        <div>
          <h1 className="text-3xl md:text-4xl title-3d">J.S RetroGames</h1>
          <p className="text-sm opacity-80">Interface inspirada no ícone. EmulatorJS + design preto/dourado/vermelho.</p>
        </div>
      </header>

      <section className="card mb-6">
        <h2 className="font-bold mb-3">Consoles</h2>
        <div className="flex flex-wrap gap-2">
          <button className={`btn ${filter==='all'?'ring-2 ring-yellow-400':''}`} onClick={()=>setFilter('all')}>Todos</button>
          {data.consoles.map(c => (
            <button key={c.id} className={`btn ${filter===c.id?'ring-2 ring-yellow-400':''}`} onClick={()=>setFilter(c.id)}>{c.name}</button>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="card">
          <h2 className="font-bold mb-3">Jogos ({games.length})</h2>
          <ul className="space-y-2 max-h-[55vh] overflow-auto pr-2">
            {games.map(g => (
              <li key={g.slug}>
                <button
                  onClick={()=>setSelected(g)}
                  className="w-full text-left hover:underline"
                  title={g.romUrl ? 'Pronto para jogar' : 'Adicione a ROM legal no arquivo data/games.json'}
                >
                  <span className="font-semibold">{g.title}</span>
                  <span className="opacity-70 text-xs ml-2">({g.console.toUpperCase()})</span>
                  {!g.romUrl && <span className="ml-2 text-xs opacity-70">(rom pendente)</span>}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="font-bold mb-3">Player</h2>
          {selected ? (
            selected.romUrl
              ? <GamePlayer romUrl={selected.romUrl} core={CORES[selected.console]} />
              : <div className="text-sm opacity-80">
                  Para jogar <b>{selected.title}</b>, edite <code>data/games.json</code> e informe a URL da ROM obtida legalmente
                  (ou coloque o arquivo em <code>/public/roms</code> e use <code>/roms/arquivo.zip</code>).
                </div>
          ) : <div>Selecione um jogo.</div>}
        </section>
      </div>

      <footer className="text-xs opacity-70 mt-8">
        <p>⚠️ Aviso legal: este projeto não distribui ROMs. Use apenas dumps de jogos que você possui/licenças livres.</p>
      </footer>
    </main>
  );
}
