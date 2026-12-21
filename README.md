# Zombi Nation — Community Gaming

Homepage cinematografica per la community gaming italiana Zombi Nation. Presenta la community multi-gioco, tra cui WoW: Forever e Aion 2, e rimanda al suo Discord. La sezione WoW pubblica il regolamento adattato dalla gilda.

## Avvio locale

```bash
npm install
npm run dev
```

## Pannello admin

Il pannello è disponibile su `/admin`. Puoi aggiornare testi e descrizioni, aggiungere o rimuovere schede gioco, programmare le news per intervalli mensili o date precise, modificare le regole e inserire schede contenuto scegliendo in quale sezione mostrarle. La pagina pubblica `/news` mostra le notizie abilitate in schede affiancate con il periodo e lo stato. I dati sono salvati in un progetto Supabase separato; il contatore mostra le visite anonime e non viene restituito alle richieste pubbliche. L'Edge Function `site-admin` verifica le sessioni e conserva le credenziali lato server. La prima password viene generata durante il provisioning e va cambiata dal pannello dopo il primo accesso.

Il link Discord è impostato direttamente nel codice e presente in header, hero, invito finale e footer.

## Build e anteprima

```bash
npm run build
npm run preview
```

## Struttura

- `src/components/SiteHeader.jsx`: navigazione desktop e menu mobile.
- `src/components/Hero.jsx`: ingresso, testo e mascotte statica.
- `src/components/CommunitySections.jsx`: presentazione, schede dei giochi, regolamento WoW e motivi per unirsi.
- `src/components/SiteFooter.jsx`: navigazione e invito Discord.
- `src/components/AudioControl.jsx`: colonna sonora in loop, mute e regolazione volume.
- `public/images/zombi-mascot.webp`: artwork fornito, ottimizzato per la hero.
- `public/images/zombi-skull-emblem.jpg`: logo senza scritte, basato sul re scheletro fornito.
- `public/audio/zombi-nation.mp3`: colonna sonora del sito.

La mascotte non si muove e non ha parallasse. Le particelle ambientali, la nebbia e le animazioni dei contenuti rispettano `prefers-reduced-motion`. Il regolamento WoW riunisce i principi ricevuti, elimina le ripetizioni e chiarisce che il testo non definisce un sistema DKP, punteggi o formule.
