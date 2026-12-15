import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import AmbientScene from './components/AmbientScene.jsx';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const discordInvite = import.meta.env.VITE_DISCORD_INVITE || '';

const particles = Array.from({ length: 28 }, (_, index) => ({
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  delay: `${(index % 9) * -0.8}s`,
  duration: `${7 + (index % 7)}s`,
  size: `${2 + (index % 3)}px`,
}));

const pillars = [
  {
    number: '01', title: 'Loot di gilda', kicker: 'TRASPARENZA', text: 'Il bottino conquistato insieme merita un percorso chiaro, che valorizzi partecipazione e contributo dei membri.', icon: 'relic',
  },
  {
    number: '02', title: 'Sistema DKP', kicker: 'IMPEGNO', text: 'Un sistema di punti pensato per riconoscere presenza, impegno e partecipazione alle attività della gilda.', icon: 'sigil',
  },
  {
    number: '03', title: 'Raid ed eventi', kicker: 'AVVENTURA', text: 'Dungeon, raid e appuntamenti per affrontare insieme i contenuti di WoW Forever.', icon: 'gate',
  },
  {
    number: '04', title: 'Community italiana', kicker: 'APPARTENENZA', text: 'Un luogo per conoscere altri giocatori, collaborare e condividere avventure anche fuori dal raid.', icon: 'banner',
  },
];

function BrandMark() {
  return <a className="brand" href="#home" aria-label="Zombi Nation, torna all'inizio"><span className="brand-seal"><span>Z</span><i /></span><span className="brand-wordmark"><b>ZOMBI</b><em>NATION</em></span></a>;
}

function DiscordLink({ className = '', children, onMissing }) {
  const href = discordInvite || '#discord';
  return <a className={className} href={href} onClick={discordInvite ? undefined : (event) => { event.preventDefault(); onMissing?.(); }} aria-disabled={!discordInvite}>{children}</a>;
}

function Icon({ name }) {
  if (name === 'relic') return <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M21 7 11 19l8 5-4 23 17 10 17-10-4-23 8-5L43 7l-11 5-11-5Z"/><path d="m21 7 11 9 11-9M19 24l13 7 13-7M19 47l13-16 13 16M32 16v15"/><circle cx="32" cy="38" r="3"/></svg>;
  if (name === 'sigil') return <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6 51 17v21L32 58 13 38V17L32 6Z"/><path d="M32 14v34M18 22l28 16M46 22 18 38M22 18l20 28M42 18 22 46"/><circle cx="32" cy="31" r="7"/></svg>;
  if (name === 'gate') return <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M11 56V31a21 21 0 0 1 42 0v25M18 56V32a14 14 0 0 1 28 0v24M26 56V34a6 6 0 0 1 12 0v22M7 56h50M8 22l7 3M56 22l-7 3M32 5v8"/><path d="m12 13 4 5m36-5-4 5M24 33l8 6 8-6"/></svg>;
  return <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 9h40v42H12zM12 17h40M32 9v8M21 27h22M21 35h22M21 43h14"/><path d="m8 55 9-4m39 4-9-4"/><circle cx="32" cy="34" r="25"/></svg>;
}

function Particles({ reduced }) {
  if (reduced) return null;
  return <div className="particle-field" aria-hidden="true">{particles.map((particle, index) => <i key={index} style={{ '--x': particle.left, '--y': particle.top, '--delay': particle.delay, '--duration': particle.duration, '--size': particle.size }} />)}</div>;
}

function App() {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const enterAnimation = reduced ? { opacity: 1 } : { opacity: 1, y: 0 };

  useEffect(() => {
    if (reduced) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.85, touchMultiplier: 1.05 });
    const syncScroll = () => ScrollTrigger.update();
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', syncScroll);
    gsap.ticker.add(raf);

    const motionContext = gsap.context(() => {
      gsap.to('.scroll-progress', {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'max', scrub: 0.25 },
      });
      gsap.to('.hero-art-canvas', {
        yPercent: 11, scale: 1.035, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-wordmark-bg', {
        yPercent: 24, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });
    }, document.querySelector('#home'));

    return () => {
      motionContext.revert();
      lenis.off('scroll', syncScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reduced]);

  function showDiscordNotice() {
    setNotice('Il link Discord verrà attivato appena inserito in .env.local.');
    window.setTimeout(() => setNotice(''), 3500);
  }

  return <main id="home">\n    <div className="scroll-progress" aria-hidden="true" />
    <div className="ambient ambient-top" aria-hidden="true" />
    <header className="site-header">
      <BrandMark />
      <button className="mobile-toggle" type="button" aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      <nav className={menuOpen ? 'nav-open' : ''} aria-label="Navigazione">
        <a href="#community" onClick={() => setMenuOpen(false)}>LA COMMUNITY</a>
        <a href="#pilastri" onClick={() => setMenuOpen(false)}>COSA TROVERAI</a>
        <a href="#codice" onClick={() => setMenuOpen(false)}>I NOSTRI VALORI</a>
        <DiscordLink className="nav-discord" onMissing={showDiscordNotice}>DISCORD <span>↗</span></DiscordLink>
      </nav>
    </header>

    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true"><div className="fog fog-a" /><div className="fog fog-b" /><div className="hero-vignette" /></div>
      <Particles reduced={reduced} />\n      <AmbientScene reduced={reduced} />
      <div className="hero-art-stage" aria-label="Zombi Nation: un non morto tende la mano verso chi guarda">
        <div className="hero-art-canvas">
          <img className="scene-image" src="/images/zombie-reach-scene.jpg" alt="Uno zombie dagli occhi verdi tende il braccio verso chi guarda" fetchPriority="high" />
        </div>
      </div>
      <div className="hero-copy">
        <motion.div className="hero-kicker" initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7, delay: .12 }}><span className="kicker-line" /> COMMUNITY ITALIANA <b>·</b> WOW FOREVER</motion.div>
        <motion.h1 id="hero-title" initial={{ opacity: 0, y: 28 }} animate={enterAnimation} transition={{ duration: .85, delay: .2, ease: [.2,.7,.2,1] }}>NON SOPRAVVIVERE DA SOLO.<br /><span>DIVENTA PARTE DELLA NATION<span className="title-dot">.</span></span></motion.h1>
        <motion.p className="hero-description" initial={{ opacity: 0, y: 12 }} animate={enterAnimation} transition={{ duration: .6, delay: .56 }}>Una community italiana, un'unica identità. Raid, avventure, bottini e una gilda costruita dai giocatori, per i giocatori.</motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={enterAnimation} transition={{ duration: .55, delay: .72 }}>
          <DiscordLink className="button-toxic" onMissing={showDiscordNotice}><span>ENTRA NELLA COMMUNITY</span><b>↗</b></DiscordLink>
          <a className="button-quiet" href="#community"><span className="play-mark">↓</span> SCOPRI LA GILDA</a>
        </motion.div>
        <div className="hero-signature"><span className="signature-rule" />NATI NEL BUIO. UNITI NELLA LOTTA.</div>
      </div>
      <div className="hero-wordmark-bg" aria-hidden="true">ZN</div>
      <div className="hero-index"><span>01</span><i /> IL RISVEGLIO</div>
      <a className="scroll-cue" href="#community"><span>SCORRI</span><i /></a>
      <div className="hero-bottomline"><span>EUROPA <b>·</b> ITALIA</span><span>UNA COMMUNITY PER WOW: FOREVER</span><span className="tricolore"><i /><i /><i /></span></div>
    </section>

    <motion.section className="story section-wrap" id="community" initial={{ opacity: 0, y: reduced ? 0 : 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7 }}>
      <div className="story-art" aria-hidden="true"><div className="story-ring" /><span className="story-watermark">Z</span><div className="story-quote-mark">“</div><div className="story-side-label">UN'ALTRA NOTTE. UN'ALTRA BATTAGLIA.</div><div className="story-coordinate">41°54' N&nbsp; 12°29' E <span>— ITALIA</span></div></div>
      <div className="story-copy"><div className="section-index"><span>01</span> <i /> LA NOSTRA STORIA</div><h2>NON SIAMO SEMPLICI<br />GIOCATORI.<br /><span>SIAMO UNA NATION.</span></h2><p className="story-lead">Zombi Nation nasce dalla voglia di creare una community italiana dove divertirsi, collaborare e affrontare insieme le sfide di WoW Forever.</p><p>Non importa da quanto tempo giochi o quale sia il tuo livello di esperienza: quello che conta è la voglia di partecipare, migliorare e condividere le avventure con gli altri.</p><p>Qui ogni membro contribuisce a costruire qualcosa di più grande.</p><a className="text-link" href="#pilastri">SCOPRI COSA CI UNISCE <span>→</span></a></div>
    </motion.section>

    <section className="pillars-section" id="pilastri">
      <div className="section-wrap">
        <motion.div className="section-heading" initial={{ opacity: 0, y: reduced ? 0 : 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }}><div><div className="section-index"><span>02</span> <i /> IL MONDO ZOMBI NATION</div><h2>UNA GILDA.<br /><span>MILLE MOTIVI.</span></h2></div><p>Non c'è una sola strada per far parte della Nation.<br />Queste sono le cose che costruiremo insieme.</p></motion.div>
        <div className="pillar-grid">{pillars.map((pillar, index) => <motion.article className={`pillar-card pillar-${pillar.icon}`} key={pillar.number} initial={{ opacity: 0, y: reduced ? 0 : 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .48, delay: index * .09 }} whileHover={reduced ? undefined : { y: -7, transition: { duration: .2 } }}>
          <div className="pillar-top"><span>{pillar.number}</span><Icon name={pillar.icon} /></div><div className="pillar-kicker">{pillar.kicker}</div><h3>{pillar.title}</h3><p>{pillar.text}</p><div className="pillar-footer"><span>IN ARRIVO</span><i>↗</i></div><div className="pillar-glow" />
        </motion.article>)}</div>
        <p className="future-note"><span>✦</span> Loot e DKP sono anticipazioni: modalità e dettagli saranno definiti insieme alla community.</p>
      </div>
    </section>

    <motion.section className="creed section-wrap" id="codice" initial={{ opacity: 0, y: reduced ? 0 : 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7 }}>
      <div className="creed-head"><div className="section-index"><span>03</span> <i /> IL CODICE DELLA NATION</div><h2>LA FORZA DELLA NATION<br /><span>È NEI SUOI MEMBRI.</span></h2><p>Il modo in cui giochiamo dice chi siamo.</p></div>
      <div className="creed-list">
        <article><span className="creed-number">I</span><div><h3>Partecipazione</h3><p>Essere presenti e contribuire alla crescita della community.</p></div><span className="creed-glyph">✳</span></article>
        <article><span className="creed-number">II</span><div><h3>Rispetto</h3><p>Collaborare con correttezza e rispetto reciproco.</p></div><span className="creed-glyph">⌁</span></article>
        <article><span className="creed-number">III</span><div><h3>Meritocrazia</h3><p>Valorizzare l'impegno e la partecipazione alle attività.</p></div><span className="creed-glyph">✦</span></article>
      </div>
      <div className="rules-note"><span className="rules-mark">!</span><p><b>LOOT E DKP, CON REGOLE CHIARE.</b><br />I dettagli completi saranno consultabili nell'area dedicata della community. Nessun valore o criterio è stato deciso in anticipo.</p><span className="rules-tail">DA DEFINIRE<br /><i>CON LA GILDA</i></span></div>
    </motion.section>

    <section className="final-call" id="discord">
      <div className="final-fog" /><div className="final-seal" aria-hidden="true">Z<span>N</span></div>
      <div className="final-content"><div className="section-index"><span>04</span> <i /> TROVA IL TUO POSTO</div><h2>LA NATION<br /><span>TI STA ASPETTANDO.</span></h2><p>Le avventure sono migliori quando non le affronti da solo.<br />Trova il tuo posto tra i non morti.</p><DiscordLink className="button-toxic final-button" onMissing={showDiscordNotice}><span>UNISCITI A ZOMBI NATION</span><b>↗</b></DiscordLink><span className="final-caption">UNA COMMUNITY ITALIANA <i /> WOW FOREVER</span></div>
      <div className="final-claw claw-left" aria-hidden="true" /><div className="final-claw claw-right" aria-hidden="true" />
    </section>

    <footer className="site-footer"><BrandMark /><span className="footer-copy">UNA COMMUNITY ITALIANA PER WOW: FOREVER</span><a href="#home" className="back-top">TORNA SU ↑</a><span className="footer-legal">ZOMBI NATION È UNA COMMUNITY FAN-MADE. WORLD OF WARCRAFT È UN MARCHIO DI BLIZZARD ENTERTAINMENT.</span></footer>
    <div className={`notice-toast ${notice ? 'visible' : ''}`} role="status" aria-live="polite">{notice}</div>
  </main>;
}

export default App;
