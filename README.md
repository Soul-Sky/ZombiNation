# Zombi Nation — WoW: Forever

Homepage cinematografica per la community italiana Zombi Nation. Il sito presenta la community e rimanda al suo Discord; non simula accessi, iscrizioni, statistiche o strumenti della gilda.

## Avvio locale

```bash
npm install
npm run dev
```

Il link Discord è impostato direttamente nel codice e presente in header, hero, invito finale e footer.

## Build e anteprima

```bash
npm run build
npm run preview
```

## Struttura

- `src/components/SiteHeader.jsx`: navigazione desktop e menu mobile.
- `src/components/Hero.jsx`: ingresso, testo e mascotte statica.
- `src/components/CommunitySections.jsx`: leggenda, gilda, loot/DKP e motivi per unirsi.
- `src/components/SiteFooter.jsx`: navigazione e invito Discord.
- `src/components/AudioControl.jsx`: colonna sonora in loop, mute e regolazione volume.
- `public/images/zombi-mascot.webp`: artwork fornito, ottimizzato per la hero.
- `public/images/zombi-skull-emblem.jpg`: logo senza scritte, basato sul re scheletro fornito.
- `public/audio/zombi-nation.mp3`: colonna sonora del sito.

La mascotte non si muove e non ha parallasse. Le particelle ambientali, la nebbia e le animazioni dei contenuti rispettano `prefers-reduced-motion`. Regole DKP, punteggi, requisiti, calendario e modalità di assegnazione restano da definire con la gilda e non sono presentati come attivi.
