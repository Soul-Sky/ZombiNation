import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
const AmbientScene = lazy(() => import('./components/AmbientScene.jsx'));
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const discordInvite = import.meta.env.VITE_DISCORD_INVITE || 'https://discord.gg/26kWMDbDf';

const features = [
  { id: '01', tag: 'COOPERAZIONE', title: 'Raid & dungeon', copy: 'Preparati, organizza il gruppo e affronta i contenuti insieme. Le vittorie migliori sono quelle conquistate come squadra.', glyph: '✳' },
  { id: '02', tag: 'CRESCITA', title: 'Progressione', copy: 'Condividi obiettivi, consigli e conoscenze. Che tu sia un veterano o un nuovo arrivato, c’è sempre spazio per migliorare.', glyph: '⌁' },
  { id: '03', tag: 'TRASPARENZA', title: 'Loot & DKP', copy: 'Un sistema di assegnazione chiaro e condiviso: regole e criteri saranno definiti insieme alla community.', glyph: '◇' },
  { id: '04', tag: 'APPARTENENZA', title: 'Community italiana', copy: 'Un punto di ritrovo per parlare, organizzarsi, trovare compagni e vivere Azeroth anche fuori dal raid.', glyph: '☼' },
];

const principles = [
  { roman: 'I', title: 'Rispetto', copy: 'Il gruppo viene prima dell’ego. Si cresce meglio quando ognuno trova il proprio spazio.' },
  { roman: 'II', title: 'Presenza', copy: 'Partecipare significa esserci, comunicare e contribuire con costanza.' },
  { roman: 'III', title: 'Lealtà', copy: 'Le regole sono condivise, le decisioni sono trasparenti e ogni membro conta.' },
];

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="Zombi Nation, torna all'inizio">
      <span className="brand-emblem" aria-hidden="true"><span>Z</span><i /></span>
      <span className="brand-wordmark"><b>ZOMBI</b><em>NATION</em></span>
    </a>
  );
}

function DiscordLink({ className = '', children, onClick }) {
  return <a className={className} href={discordInvite} target="_blank" rel="noopener noreferrer" onClick={onClick}>{children}</a>;
}

function ArrowMark() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 16 16 4M6 4h10v10" /></svg>;
}

function SectionEyebrow({ number, children }) {
  return <div className="section-eyebrow"><span>{number}</span><i />{children}</div>;
}

function App() {
  const reducedMotion = useReducedMotion();
  const reduced = Boolean(reducedMotion);
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const rootRef = useRef(null);

  const handleHeroPointer = (event) => {
    if (reduced || !heroRef.current || event.pointerType === 'touch') return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroRef.current.style.setProperty('--pointer-x', `${x * 18}px`);
    heroRef.current.style.setProperty('--pointer-y', `${y * 14}px`);
  };

  const resetHeroPointer = () => {
    if (!heroRef.current) return;
    heroRef.current.style.setProperty('--pointer-x', '0px');
    heroRef.current.style.setProperty('--pointer-y', '0px');
  };

  useEffect(() => {
    if (reduced) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1 });
    const syncScroll = () => ScrollTrigger.update();
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', syncScroll);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.to('.scroll-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'max', scrub: 0.25 },
      });

      gsap.from('.hero-copy .hero-eyebrow, .hero-copy h1, .hero-copy .hero-intro, .hero-copy .hero-actions, .hero-copy .hero-footnote', {
        y: 28, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.18,
      });

      gsap.to('.scene-image', {
        yPercent: 12, scale: 1.075, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.1 },
      });
      gsap.to('.hero-wordmark', {
        yPercent: 24, opacity: 0.45, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });
      gsap.to('.hero-atmosphere', {
        yPercent: 18, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.4 },
      });

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });

      gsap.utils.toArray('.feature-card').forEach((card, index) => {
        gsap.fromTo(card, { y: 44, opacity: 0, rotateX: 4 }, {
          y: 0, opacity: 1, rotateX: 0, duration: 0.8, delay: index * 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: '.features-grid', start: 'top 82%', once: true },
        });
      });

      gsap.fromTo('.principle-row', { x: 34, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.75, stagger: 0.13, ease: 'power3.out',
        scrollTrigger: { trigger: '.principles-list', start: 'top 82%', once: true },
      });
      gsap.to('.manifesto-art', {
        yPercent: -9, ease: 'none',
        scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: 1 },
      });
    }, rootRef);

    return () => {
      context.revert();
      lenis.off('scroll', syncScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reduced]);

  return (
    <main ref={rootRef} id="home">
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <BrandMark />
        <button className={`mobile-toggle ${menuOpen ? 'is-open' : ''}`} type="button" aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'nav-open' : ''} aria-label="Navigazione principale">
          <a href="#manifesto" onClick={() => setMenuOpen(false)}>LA GILDA</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>ESPERIENZA</a>
          <a href="#principles" onClick={() => setMenuOpen(false)}>IL CODICE</a>
          <DiscordLink className="nav-cta" onClick={() => setMenuOpen(false)}>ENTRA SU DISCORD <ArrowMark /></DiscordLink>
        </nav>
      </header>

      <section ref={heroRef} className="hero" aria-labelledby="hero-title" onPointerMove={handleHeroPointer} onPointerLeave={resetHeroPointer}>
        <div className="hero-art-stage" aria-hidden="true">
          <div className="hero-art-canvas">
            <img className="scene-image" src="/images/zombie-reach-scene.jpg" alt="" fetchPriority="high" />
          </div>
        </div>
        <div className="hero-atmosphere" aria-hidden="true"><div className="hero-moon" /><div className="hero-fog hero-fog-one" /><div className="hero-fog hero-fog-two" /><div className="hero-vignette" /></div>
        <Suspense fallback={null}><AmbientScene reduced={reduced} /></Suspense>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-copy">
            <div className="hero-eyebrow"><span className="eyebrow-line" /> COMMUNITY ITALIANA <b>·</b> WORLD OF WARCRAFT: FOREVER</div>
            <h1 id="hero-title">IL BUIO CI HA<br /><span>RESI UNA</span><br /><em>NAZIONE.</em></h1>
            <p className="hero-intro">Azeroth è più grande quando la affronti insieme. Trova la tua squadra, condividi le avventure e diventa parte di qualcosa che va oltre il singolo personaggio.</p>
            <div className="hero-actions">
              <DiscordLink className="button-primary"><span>UNISCITI ALLA NATION</span><ArrowMark /></DiscordLink>
              <a className="button-secondary" href="#manifesto"><span className="scroll-symbol">↓</span> ESPLORA LA GILDA</a>
            </div>
            <div className="hero-footnote"><i /> NATI NEL BUIO. UNITI NELLA LOTTA.</div>
          </div>
        </div>
        <div className="hero-wordmark" aria-hidden="true">ZN</div>
        <div className="hero-side-index"><span>01</span><i /> IL RISVEGLIO</div>
        <div className="hero-bottom-meta"><span>EUROPA <b>·</b> ITALIA</span><span>UNA COMMUNITY PER WOW: FOREVER</span><span className="italian-mark"><i /><i /><i /></span></div>
        <a className="hero-scroll" href="#manifesto" aria-label="Scorri alla sezione successiva"><span>SCENDI NELLE OMBRE</span><i /></a>
      </section>

      <div className="signal-strip" aria-label="I valori della community">
        <div className="signal-track">
          {Array.from({ length: 2 }, (_, repeat) => <div className="signal-group" key={repeat} aria-hidden={repeat === 1}>
            <span>UNA GILDA, UNA SOLA DIREZIONE</span><i>✳</i><span>FORZA NEL GRUPPO</span><i>✳</i><span>AVVENTURE CONDIVISE</span><i>✳</i><span>COMMUNITY ITALIANA</span><i>✳</i>
          </div>)}
        </div>
      </div>

      <section className="manifesto section-shell" id="manifesto">
        <div className="manifesto-art" data-reveal>
          <div className="art-frame">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-sigil">Z</div>
            <div className="art-coordinate">AZEROTH // 001</div>
            <div className="art-caption"><span>NON È SOLO UN GIOCO.</span><b>È CASA.</b></div>
          </div>
          <span className="art-side-note">THE NATION RISES</span>
        </div>
        <div className="manifesto-copy" data-reveal>
          <SectionEyebrow number="01">IL MANIFESTO</SectionEyebrow>
          <h2>NON CERCHIAMO<br />COMPARSE.<br /><span>CERCHIAMO FRATELLI.</span></h2>
          <p className="manifesto-lead">Zombi Nation nasce per chi vuole vivere WoW Forever con una vera squadra al proprio fianco.</p>
          <p>Un luogo dove organizzarsi, imparare, affrontare dungeon e raid, festeggiare le vittorie e ripartire dopo ogni sconfitta. Non serve essere il giocatore perfetto: conta la voglia di esserci.</p>
          <a className="text-link" href="#features">SCOPRI COSA CI ASPETTA <ArrowMark /></a>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-shell">
          <div className="features-heading" data-reveal>
            <div><SectionEyebrow number="02">IL MONDO ZOMBI NATION</SectionEyebrow><h2>PIÙ DI UNA GILDA.<br /><span>UNA FORZA SOLA.</span></h2></div>
            <p>Ogni avventura ha bisogno di alleati.<br />Queste sono le fondamenta che costruiremo insieme.</p>
          </div>
          <div className="features-grid">
            {features.map((feature) => <article className="feature-card" key={feature.id}>
              <div className="feature-top"><span>{feature.id} / 04</span><b>{feature.glyph}</b></div>
              <div className="feature-tag">{feature.tag}</div>
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
              <div className="feature-bottom"><span>ZOMBI NATION</span><i>↗</i></div>
              <div className="feature-aura" />
            </article>)}
          </div>
          <p className="feature-disclaimer"><span>✦</span> Le modalità organizzative, inclusi loot e DKP, saranno definite e comunicate insieme alla community.</p>
        </div>
      </section>

      <section className="principles-section section-shell" id="principles">
        <div className="principles-heading" data-reveal>
          <SectionEyebrow number="03">IL CODICE DELLA NATION</SectionEyebrow>
          <h2>LA NOSTRA FORZA<br /><span>SIAMO NOI.</span></h2>
          <p>Non promettiamo un mondo perfetto.<br />Promettiamo di costruirlo insieme.</p>
        </div>
        <div className="principles-list">
          {principles.map((principle) => <article className="principle-row" key={principle.roman}>
            <span className="principle-number">{principle.roman}</span>
            <div><h3>{principle.title}</h3><p>{principle.copy}</p></div>
            <span className="principle-mark">✳</span>
          </article>)}
        </div>
      </section>

      <section className="join-section" id="join">
        <div className="join-backdrop" aria-hidden="true"><div className="join-glow" /><div className="join-rings" /></div>
        <div className="join-content" data-reveal>
          <SectionEyebrow number="04">IL TUO POSTO È QUI</SectionEyebrow>
          <div className="join-overline">NON RESTARE NELL'OMBRA</div>
          <h2>LA NATION<br /><span>TI ASPETTA.</span></h2>
          <p>La prossima storia che racconteremo potrebbe essere la tua.<br />Entra, conosci la community e preparati alla prossima avventura.</p>
          <DiscordLink className="button-primary join-button"><span>ENTRA NEL NOSTRO DISCORD</span><ArrowMark /></DiscordLink>
          <div className="join-footnote"><i /> COMMUNITY ITALIANA <b>·</b> WOW FOREVER</div>
        </div>
        <div className="join-watermark" aria-hidden="true">Z</div>
      </section>

      <footer className="site-footer">
        <BrandMark />
        <span className="footer-motto">NATI NEL BUIO. UNITI NELLA LOTTA.</span>
        <a className="back-top" href="#home">TORNA ALL'INIZIO ↑</a>
        <p className="footer-legal">ZOMBI NATION È UNA COMMUNITY FAN-MADE. WORLD OF WARCRAFT È UN MARCHIO DI BLIZZARD ENTERTAINMENT.</p>
      </footer>
    </main>
  );
}

export default App;
