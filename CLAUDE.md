# Tony Figueroa — Portfolio

CRA + craco frontend v `frontend/`. Produkční build jde do `frontend/build/`.
Živý web: **https://www.antoninfigueroa.cz** — hosting Forpsi (shared FTP hosting).

## Deploy na Forpsi

Web je live od 2026-10-01. FTP nejde z cloudové session Claude Code (port 21 je blokovaný), proto dvě cesty:

1. **GitHub Action `Deploy to Forpsi`** (`.github/workflows/deploy-forpsi.yml`): běží po merge do `main` nebo ručně přes Run workflow, jde spustit i z telefonu. Potřebuje secret `FTP_PASSWORD` a povolené FTP přihlášení z USA ve Forpsi (admin → Webhosting → doména → FTP).
2. **Lokálně:** `git pull origin main && ./deploy.sh` (potřebuje `.env.deploy`).

Akce poprvé prošla 2026-12-23, po povolení USA ve Forpsi a uložení hesla. Kdyby se vrátila chyba FTP 530, zkontroluj obojí. Podrobnosti a nouzový postup přes WebFTP: `DEPLOY_NOTES.md`.

## Pravidla pro práci se soubory — VŽDY DODRŽUJ

**PŘED každým Edit/Write existujícího souboru ho NEJPRVE přečti nástrojem Read
(v aktuální session).** Grep nestačí — Edit na nepřečtený soubor vždy selže
chybou "File has not been read yet". Tahle chyba se opakovala v mnoha sessions,
typicky u `frontend/src/mock.js` (najdi přes Grep → rovnou Edit → chyba).
U velkých souborů stačí přečíst cílovou sekci přes offset/limit.
Detailní checklist: `.claude/skills/read-before-edit/SKILL.md`.

## Stack
- React 18, CRA + craco, Tailwind CSS, React Router v6
- Veškerý obsah a překlady (CS/EN/RU/ES) v `frontend/src/mock.js`
- Komponenty v `frontend/src/components/`
- Statická média v `frontend/public/media/`

## Design (2026-12-23): „živý svět / digitální dvojče"
- Hero: jedna 3D scéna (three.js, `src/three/world.js` + `generate.js`) rozdělená šikmým švem. Vlevo louka, vpravo tatáž scéna jako bodový sken a kořeny jako síť. Šev jde táhnout (`Hero.jsx`), při scrollu se kamera ponoří do kořenů. Nejdřív se ukážou statické snímky `media/hero-{day,twin}-{w,t}.webp` (w = na šířku, t = na výšku), živá scéna se spustí až po načtení nebo první interakci a jen s grafickou kartou (`lib/gpu.js`). `?3d` v adrese ji vynutí. Po změně kompozice scény je nutné snímky znovu vyrenderovat (`createWorld` má parametr `frame`)
- Text hera je vykreslený dvakrát (`.side-day`, `.side-twin`) a oříznutý přes `--sx`/`--so`; zalomení titulku synchronizuje `syncTitle`
- Zvířata: `public/models/herd.glb` (Karel, Avala, Pogo), modely CC BY 4.0 → **autoři v patičce musí zůstat**
- Paleta v `index.css`: paper #f1f3eb, ink #131a15, carbon #0b0f0e, jediný akcent vlčí mák #c93d25 (na tmavé #ff6b4a). Font Geologica (na digitální straně osa SHRP 100), JetBrains Mono jen v terminálu. Fonty jsou self-hosted
- Sekce mají `data-tone="paper|carbon|seam"`, podle toho se barví hlavička
- `Interests.jsx`: záliby jako hratelný seznam (louka v noci, terminál, jezdcova procházka, poker, Louka Run, kouzla, Holly, vinyl)
- Šachové tahy u sekcí tvoří legální partii: 1. e4 e5 2. Nc3 Nc6 3. Bc4 Bc5 4. Qh5 Nf6 5. Qxf7#
- Easter eggy: psaní `nox`/`lumos`/`smeg`/`warp`/…, Konami, terminál (klávesa ` nebo tlačítko >_), příkazy v `lib/commands.js`, efekty přes `lib/fx.js` → `EasterEggs.jsx`. Boot obrazovka se spouští příkazem `reboot`

- Logo: původní animovaný monogram AF (`AFLogo.jsx`). Soubory v `public/logo/` používají jiné weby → **neměnit, nemazat, nepřejmenovávat**
- Easter eggy, terminál a toasty jsou v odloženém chunku `Extras.jsx`; události před jeho načtením přehraje `lib/early.js`
- Tailwind čte z `components/ui/` jen `sonner` a `matrix-rain`; při použití další ui komponenty ji přidej do `tailwind.config.js`

## Změny 2026-07-11
- Platební možnosti: poznámka „peníze / Bitcoin a kryptoměny / výměnný obchod" na hlavní stránce (ServicesTeaser) + rozšířená barter sekce na /sluzby (všechny 4 jazyky)
- Nový skill `.claude/skills/read-before-edit` (guardrail: Read před Edit)

## Změny 2026-06-19
- Stránka Služby: přidána tabulka srovnání cen agentura vs. Tony (všechny 4 jazyky)
- Nové projekty: Škola pokojný bojovník (skolapokojnybojovnik.cz) + Vejce Chvalov / Vaječný deník (vejcechvalov.cz)
- Loga: `skola-pokojny-bojovnik-logo.jpg`, `vejcechvalov-logo.svg` v `public/media/`
