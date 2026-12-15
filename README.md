# Zombi Nation — WoW Forever

Landing page per la community italiana Zombi Nation.

## Stack
- React 19 + Vite
- Motion for UI transitions
- Three.js, React Three Fiber and Drei for the decorative WebGL scene
- GSAP + ScrollTrigger for cinematic scroll sequences
- Lenis for smooth scrolling

## Local development
```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `VITE_DISCORD_INVITE` in `.env.local` to activate the Discord buttons. Do not commit private tokens or secrets.

## Build
```bash
npm run build
npm run preview
```

The decorative WebGL scene and GSAP/Lenis effects respect the user's reduced-motion preference. The static hero artwork remains the fallback visual.
