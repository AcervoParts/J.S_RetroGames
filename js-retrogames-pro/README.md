# J.S RetroGames (Pro)

Hub moderno de jogos retrô com **EmulatorJS**, interface inspirada no seu ícone e lista pré-configurada de jogos.
> ⚠️ **Sem ROMs incluídas.** Para cumprir a lei, informe somente URLs/arquivos de ROM obtidos legalmente.

## Como usar
1. Instale dependências (`pnpm i` ou `npm i`).
2. Rode em desenvolvimento: `npm run dev` e acesse `http://localhost:5173`.
3. Para publicar (Vercel recomendado): conecte o repositório e faça deploy. Os headers COOP/COEP estão configurados.

## Adicionando ROMs (sem upload externo opcional)
- Coloque seus arquivos em `public/roms/` e preencha `romUrl` no `data/games.json` como `"/roms/NOME.zip"`.
- Ou preencha `romUrl` com um **link seu** (com CORS habilitado).

## Aviso legal
Este repositório **não** contém nem referencia a URLs piratas. Você é responsável por garantir direitos de uso das ROMs.

## Créditos
- [EmulatorJS](https://github.com/EmulatorJS/EmulatorJS)
