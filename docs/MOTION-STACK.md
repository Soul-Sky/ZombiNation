# Motion stack — Zombi Nation

## Runtime
- **GSAP + ScrollTrigger**: reading-progress indicator and subtle section reveals.
- **Lenis**: wheel-scroll smoothing, synchronized with GSAP's ticker.
- A small canvas layer draws ambient particles over the hero. The artwork and mascot remain static.

## Performance and accessibility
- The particle canvas caps device-pixel ratio at 1.5 and uses fewer particles on small screens.
- Reduced-motion preferences disable Lenis and freeze the particle canvas.
- The character image has no float, zoom, pointer parallax or scroll transform.
- No WebGL scene is loaded for decorative effects.
