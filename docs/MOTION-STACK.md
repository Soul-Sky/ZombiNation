# Motion stack — Zombi Nation

## Runtime
- **Motion**: component transitions and in-view UI reveals.
- **Three.js + React Three Fiber + Drei**: transparent WebGL layer with floating spores and low-poly rune fragments.
- **GSAP + ScrollTrigger**: hero artwork parallax and page reading-progress indicator.
- **Lenis**: smooth wheel scrolling, synchronized with GSAP's ticker and ScrollTrigger.

## Performance and accessibility
- WebGL uses a capped device-pixel ratio and disables antialiasing to reduce GPU cost.
- The 3D layer is decorative and never captures pointer input.
- WebGL and cinematic scroll effects are disabled when `prefers-reduced-motion` is active.
- The static hero artwork remains the primary visual and fallback.

## Optional tools deliberately not added
Theatre.js needs an authored timeline and Rive needs a real `.riv` asset; neither is a runtime requirement for this landing page. React Bits, Magic UI and Aceternity UI are component collections, not a single required runtime dependency; reuse individual patterns only when they fit the existing visual system.
