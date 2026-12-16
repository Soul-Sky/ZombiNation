import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useMotionValue, useSpring } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
const AmbientScene = lazy(() => import('./components/AmbientScene.jsx'));

const discordInvite = import.meta.env.VITE_DISCORD_INVITE || 'https://discord.gg/26kWMDbDf';

const chapters = [
  { n: '01', tag: 'THE HUNT', title: 'Non giochi da solo.', body: 'Dungeon, raid, progressione. Ogni impresa diventa una storia quando hai qualcuno al tuo fianco.', icon: '✳' },
  { n: '02', tag: 'THE COVENANT', title: 'La fiducia si conquista.', body: 'Regole chiare, rispetto reciproco e un sistema di loot trasparente. Qui il gruppo viene prima dell’ego.', icon: '⌁' },
  { n: '03', tag: 'THE NATION', title: 'Una casa oltre Azeroth.', body: 'Una community italiana viva anche fuori dal gioco: incontri, guide, risate e nuove avventure.', icon: '◈' },
];

const pillars = [
  { id: 'A', title: 'Cooperazione', detail: 'Si avanza insieme. Nessuno resta indietro.' },
  { id: 'B', title: 'Lealtà', detail: 'La parola data vale più del bottino.' },
  { id: 'C', title: 'Rispetto', detail: 'Ogni membro porta valore alla Nation.' },
];

function Arrow({ diagonal = false }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M7 6h11v11' : 'M4 12h15m-6-6 6 6-6 6'} /></svg>;
}

function Sigil({ small = false }) {
  return <svg className={small ? 'sigil sigil-small' : 'sigil'} viewBox="0 0 100 112" aria-hidden="true">
    <path d="M50 4 91 22 85 77 50 106 15 77 9 22Z" />
    <path d="M27 29 38 18 48 31 59 16 75 31 68 45 76 64 58 86 43 79 25 86 20 62 32 48Z" />
    <path d="M37 48 45 43 49 53 43 59 36 57ZM61 46 69 49 65 59 58 57Z" />
    <path d="M43 69 51 75 61 68" />
  </svg>;
}

function Brand({ compact = false }) {
  return <a className={'brand' + (compact ? ' brand-compact' : '')} href="#top" aria-label="Zombi Nation, torna all'inizio">
    <span className="brand-mark"><Sigil small /></span>
    <span className="brand-name"><b>ZOMBI</b><i>NATION</i></span>
  </a>;
}

function SectionLabel({ index, children }) {
  return <div className="section-label"><span>{index}</span><i />{children}</div>;
}

function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0, height = 0, raf = 0;
    const pointer = { x: -1000, y: -1000 };
    const count = window.innerWidth < 700 ? 34 : 76;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.8 + .35,
      speed: Math.random() * .00032 + .00008, drift: (Math.random() - .5) * .00045,
      alpha: Math.random() * .5 + .18, phase: Math.random() * Math.PI * 2,
    }));
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth; height = canvas.clientHeight;
      canvas.width = width * dpr; canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = e => { const r = canvas.getBoundingClientRect(); pointer.x = e.clientX-r.left; pointer.y = e.clientY-r.top; };
    const leave = () => { pointer.x = -1000; pointer.y = -1000; };
    let last = 0;
    const draw = time => {
      if (time-last < 32 && !reduce) { raf = requestAnimationFrame(draw); return; }
      last = time;
      ctx.clearRect(0,0,width,height);
      particles.forEach(p => {
        if (!reduce) { p.y -= p.speed * 16; p.x += p.drift * 16 + Math.sin(time*.00035+p.phase)*.00008; }
        if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
        const x=p.x*width, y=p.y*height;
        const dx=x-pointer.x, dy=y-pointer.y, dist=Math.hypot(dx,dy);
        const glow=dist<145 ? (1-dist/145)*.8 : 0;
        ctx.beginPath(); ctx.arc(x,y,p.r+glow*1.1,0,Math.PI*2);
        ctx.fillStyle='rgba(190,255,91,'+(p.alpha+glow)+')'; ctx.shadowBlur=glow*17+5; ctx.shadowColor='#a9ff38'; ctx.fill(); ctx.shadowBlur=0;
      });
      if (!reduce) raf=requestAnimationFrame(draw);
    };
    resize(); draw(0);
    window.addEventListener('resize',resize); canvas.addEventListener('pointermove',move); canvas.addEventListener('pointerleave',leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize',resize); canvas.removeEventListener('pointermove',move); canvas.removeEventListener('pointerleave',leave); };
  }, []);
  return <canvas className="particle-field" ref={canvasRef} aria-hidden="true" />;
}

function App() {
  const reduced = Boolean(useReducedMotion());
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const smoothX = useSpring(cursorX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(cursorY, { stiffness: 90, damping: 22 });

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.18, smoothWheel: true, wheelMultiplier: .88 });
    const onScroll = () => ScrollTrigger.update();
    const tick = t => lenis.raf(t * 1000);
    lenis.on('scroll', onScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.to('.reading-line', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'max', scrub: .2 } });
      gsap.from('.hero-kicker, .hero-title, .hero-lede, .hero-cta-row, .hero-bottom-note', { y: 34, opacity: 0, duration: 1, stagger: .13, ease: 'power4.out', delay: .2 });
      gsap.from('.hero-figure', { y: 90, scale: .88, opacity: 0, duration: 1.55, ease: 'power4.out', delay: .12 });
      gsap.to('.hero-figure', { yPercent: 9, rotate: 2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 } });
      gsap.to('.hero-backdrop', { scale: 1.12, yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.4 } });
      gsap.utils.toArray('[data-reveal]').forEach((el) => gsap.fromTo(el, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }));
      gsap.utils.toArray('.chapter-card').forEach((el, i) => gsap.fromTo(el, { y: 52, opacity: 0, rotateX: 7 }, { y: 0, opacity: 1, rotateX: 0, duration: .9, delay: i*.12, ease: 'power3.out', scrollTrigger: { trigger: '.chapter-grid', start: 'top 82%', once: true } }));
      gsap.fromTo('.oath-line', { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: .8, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: '.oath-list', start: 'top 82%', once: true } });
      gsap.to('.closing-rune', { rotate: 360, ease: 'none', scrollTrigger: { trigger: '.closing', start: 'top bottom', end: 'bottom top', scrub: 2 } });
    }, rootRef);
    return () => { ctx.revert(); lenis.off('scroll', onScroll); gsap.ticker.remove(tick); lenis.destroy(); };
  }, [reduced]);

  const moveHero = e => {
    if (reduced || e.pointerType === 'touch') return;
    const r = heroRef.current?.getBoundingClientRect();
    if (!r) return;
    cursorX.set((e.clientX-r.left-r.width/2)/r.width*24);
    cursorY.set((e.clientY-r.top-r.height/2)/r.height*18);
  };

  return <main ref={rootRef} id="top">
    <div className="reading-line" />
    <header className="site-header">
      <Brand />
      <button className={'menu-toggle'+(menuOpen?' is-open':'')} aria-label={menuOpen?'Chiudi menu':'Apri menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v=>!v)}><span/><span/></button>
      <nav className={menuOpen?'nav-open':''} aria-label="Navigazione principale">
        <a href="#lore" onClick={()=>setMenuOpen(false)}>LA LEGGENDA</a>
        <a href="#experience" onClick={()=>setMenuOpen(false)}>LA GILDA</a>
        <a href="#code" onClick={()=>setMenuOpen(false)}>IL PATTO</a>
        <a className="nav-join" href={discordInvite} target="_blank" rel="noreferrer" onClick={()=>setMenuOpen(false)}>ENTRA NELLA NATION <Arrow diagonal /></a>
      </nav>
    </header>

    <section className="hero" ref={heroRef} onPointerMove={moveHero}>
      <div className="hero-backdrop" />
      <div className="hero-vignette" />
      <Suspense fallback={null}><AmbientScene reduced={reduced} /></Suspense>
      <ParticleField />
      <div className="hero-gridlines" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="live-dot" /> COMMUNITY ITALIANA <i> / </i> WORLD OF WARCRAFT: FOREVER</div>
          <h1 className="hero-title">IL BUIO<br/><span>HA UN</span><br/><em>NOME.</em></h1>
          <p className="hero-lede">Non siamo eroi. Non siamo santi.<br/>Siamo quelli che restano quando cala l'oscurità.</p>
          <div className="hero-cta-row">
            <a className="cta-primary" href={discordInvite} target="_blank" rel="noreferrer"><span>UNISCITI ALLA NATION</span><Arrow diagonal /></a>
            <a className="cta-discover" href="#lore"><span className="play-mark">↓</span> SCOPRI IL NOSTRO MONDO</a>
          </div>
          <div className="hero-bottom-note"><span>EUROPA · ITALIA</span><i/> UNA SOLA COMMUNITY. INFINITE STORIE.</div>
        </div>
        <motion.div className="hero-figure-wrap" style={{ x: smoothX, y: smoothY }}>
          <div className="figure-aura" />
          <div className="figure-ring ring-a" /><div className="figure-ring ring-b" />
          <div className="figure-orbit"><span/><span/><span/></div>
          <img className="hero-figure" src="/images/zombi-mascot.svg" alt="La mascotte non morta di Zombi Nation" />
          <div className="figure-stamp"><span>ZN</span><i>THE UNDEAD NATION</i></div>
          <div className="figure-coordinate">41° 54' N / AZEROTH</div>
          <div className="figure-scanline" />
        </motion.div>
      </div>
      <div className="hero-index"><span>01</span><i/>THE AWAKENING</div>
      <a className="hero-scroll" href="#lore"><span>SCORRI PER ENTRARE</span><i/></a>
      <div className="hero-edge">ZOMBI NATION — EST. IN THE DARK</div>
    </section>

    <div className="ticker" aria-label="Valori della community"><div className="ticker-track">{Array.from({length:2},(_,i)=><div className="ticker-set" key={i}><span>UNA GILDA. UNA FAMIGLIA.</span><b>✳</b><span>NESSUNO RESTA INDIETRO.</span><b>✳</b><span>IL BUIO È CASA.</span><b>✳</b><span>WORLD OF WARCRAFT: FOREVER</span><b>✳</b></div>)}</div></div>

    <section className="lore section-shell" id="lore">
      <div className="lore-left" data-reveal>
        <SectionLabel index="01">IL RISVEGLIO</SectionLabel>
        <div className="lore-quote">"Quando il mondo<br/>si spegne, <span>noi</span><br/><em>ci accendiamo.</em>"</div>
        <div className="lore-signature"><Sigil small/><span>IL PATTO DELLA NATION</span></div>
      </div>
      <div className="lore-right" data-reveal>
        <div className="lore-eyebrow">NON È UNA GILDA COME LE ALTRE</div>
        <h2>UNA STORIA CHE<br/>SI SCRIVE <span>INSIEME.</span></h2>
        <p>Zombi Nation è una community italiana nata per chi vuole vivere WoW Forever con una vera squadra. Non importa da dove parti o quanto sei esperto: conta la voglia di esserci, imparare e costruire qualcosa che duri.</p>
        <p>Qui le vittorie si condividono, le sconfitte diventano esperienza e ogni nuovo membro porta una storia che vale la pena ascoltare.</p>
        <a className="under-link" href="#experience">ENTRA NELLA LEGGENDA <Arrow diagonal/></a>
      </div>
      <div className="lore-watermark">ZN</div>
    </section>

    <section className="experience" id="experience">
      <div className="section-shell">
        <div className="experience-heading" data-reveal>
          <div><SectionLabel index="02">IL MONDO ZOMBI NATION</SectionLabel><h2>NON GUARDARE<br/><span>DA FUORI.</span></h2></div>
          <p>Ogni avventura ha bisogno di alleati.<br/>Trova il tuo posto nella Nation.</p>
        </div>
        <div className="chapter-grid">
          {chapters.map((item,i)=><article className="chapter-card" key={item.n} onMouseEnter={()=>setActiveChapter(i)}>
            <div className="chapter-top"><span>CHAPTER {item.n}</span><b>{item.icon}</b></div>
            <div className="chapter-index">{item.n}</div>
            <div className="chapter-tag">{item.tag}</div>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <div className="chapter-bottom"><span>DISCOVER THE NATION</span><i>{activeChapter===i?'✦':'↗'}</i></div>
            <div className="chapter-glow"/>
          </article>)}
        </div>
      </div>
    </section>

    <section className="oath section-shell" id="code">
      <div className="oath-heading" data-reveal>
        <SectionLabel index="03">IL CODICE</SectionLabel>
        <h2>IL NOSTRO<br/><span>GIURAMENTO.</span></h2>
        <p>Non promettiamo un mondo perfetto.<br/>Promettiamo di costruirlo insieme.</p>
      </div>
      <div className="oath-list">
        {pillars.map(item=><div className="oath-line" key={item.id}><span>{item.id}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><i>✳</i></div>)}
      </div>
    </section>

    <section className="closing">
      <div className="closing-noise"/>
      <div className="closing-rune"><Sigil/></div>
      <div className="closing-content" data-reveal>
        <SectionLabel index="04">IL TUO POSTO È QUI</SectionLabel>
        <div className="closing-kicker">LA NATION TI STA CHIAMANDO</div>
        <h2>ENTRA NEL<br/><span>RISVEGLIO.</span></h2>
        <p>La prossima storia che racconteremo potrebbe essere la tua.</p>
        <a className="cta-primary cta-large" href={discordInvite} target="_blank" rel="noreferrer"><span>ENTRA NEL NOSTRO DISCORD</span><Arrow diagonal/></a>
        <div className="closing-foot"><span className="live-dot"/> COMMUNITY ITALIANA <i>·</i> WOW FOREVER</div>
      </div>
      <div className="closing-coordinate">ZOMBI NATION // 001</div>
    </section>

    <footer className="footer">
      <Brand compact/>
      <p>NATI NEL BUIO. UNITI NELLA LOTTA.</p>
      <a href="#top">TORNA ALL'INIZIO ↑</a>
      <small>ZOMBI NATION È UNA COMMUNITY FAN-MADE. WORLD OF WARCRAFT È UN MARCHIO DI BLIZZARD ENTERTAINMENT.</small>
    </footer>
  </main>;
}

export default App;
