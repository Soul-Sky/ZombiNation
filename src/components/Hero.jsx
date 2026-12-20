import ParticleField from './ParticleField.jsx';
import { useSiteContent } from '../content/siteContent.js';

const discordInvite = 'https://discord.gg/26kWMDbDf';

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11" /></svg>;
}

export default function Hero() {
  const { content } = useSiteContent();
  const text = content.text;
  const heroWords = text['hero.title'].trim().split(/\s+/);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-castle"><img src="/images/gothic-cemetery-moon.png" alt="" /></div>
        <div className="hero-haze haze-one" /><div className="hero-haze haze-two" />
        <div className="hero-vignette" />
      </div>
      <ParticleField />
      <div className="hero-art" aria-hidden="true">
        <div className="figure-aura" />
        <img
          className="hero-figure"
          src="/images/zombi-mascot.webp"
          alt=""
          width="1600"
          height="2133"
          fetchPriority="high"
          decoding="async"
        />
        <span className="hero-coordinate">ZOMBI NATION · ITALIA</span>
      </div>
      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-kicker"><span className="live-dot" /> {text['hero.kicker']}</div>
          <h1 className="hero-title" id="hero-title">{heroWords.slice(0, -1).join(' ')}<br /><em>{heroWords.at(-1)}</em></h1>
          <p className="hero-lede">{text['hero.description']}</p>
          <div className="hero-cta-row">
            <a className="cta-primary" href={discordInvite} target="_blank" rel="noreferrer">
              <span>{text['hero.join']}</span><Arrow />
            </a>
            <a className="cta-discover" href="#games"><span className="play-mark" aria-hidden="true">↓</span> {text['hero.discover']}</a>
          </div>
          <div className="hero-bottom-note"><span>EUROPA · ITALIA</span><i /> UNA COMMUNITY, MOLTI GIOCHI.</div>
        </div>
      </div>
      <div className="hero-index" aria-hidden="true"><span>01</span><i /> IL RISVEGLIO</div>
      <a className="hero-scroll" href="#lore"><span>SCORRI PER ENTRARE</span><i /></a>
    </section>
  );
}
