# Zombi Nation — WoW: Forever

Splash home immersiva per la community italiana Zombi Nation. Questa fase contiene solo la pagina di presentazione: nessun account, pannello membri, gestione DKP, loot o raid è stato implementato.

## Avvio locale

1. Installa Node.js 20.19+.
2. Esegui `npm install`.
3. Copia `.env.example` in `.env.local` e inserisci l'invito Discord della community in `VITE_DISCORD_INVITE`.
4. Esegui `npm run dev` e apri l'indirizzo locale mostrato da Vite.

Se il link Discord non è configurato, i pulsanti mostrano un messaggio e non aprono un URL fittizio.

## Contenuti

- Hero cinematografica con ritaglio originale dell'immagine di riferimento, particelle e nebbia.
- L'illustrazione originale resta intera e ferma; non ci sono animazioni sul braccio.
- Presentazione della community, quattro pilastri, filosofia e anteprima informativa DKP/loot.
- CTA Discord configurabile, navigazione mobile, metadati social, favicon e layout responsive.
- Animazioni Motion con supporto alle preferenze `prefers-reduced-motion`.

Il ritaglio cinematografico fermo è in `public/images/zombie-reach-scene.jpg`.

## Decisioni rimandate

Regole DKP, gestione del loot e modalità di partecipazione saranno definite con la gilda prima di implementare strumenti gestionali. Wishlist, aste/offerte DKP e Soft Reserve restano fuori perimetro.
