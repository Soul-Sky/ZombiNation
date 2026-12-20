import ParticleField from './ParticleField.jsx';

const discordInvite = 'https://discord.gg/26kWMDbDf';

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11" /></svg>;
}

export default function Hero() {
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
          <div className="hero-kicker"><span className="live-dot" /> COMMUNITY GAMING ITALIANA <i>·</i> MOLTI MONDI</div>
          <h1 className="hero-title" id="hero-title">IL BUIO<br /><span>HA UN</span><br /><em>NOME.</em></h1>
          <p className="hero-lede">Non siamo eroi. Non siamo santi. Siamo una community italiana che si ritrova su WoW: Forever, Aion 2 e tanti altri giochi. Si entra per giocare, si resta per le persone con cui condividere le avventure.</p>
          <div className="hero-cta-row">
            <a className="cta-primary" href={discordInvite} target="_blank" rel="noreferrer">
              <span>ENTRA NELLA NATION</span><Arrow />
            </a>
            <a className="cta-discover" href="#games"><span className="play-mark" aria-hidden="true">↓</span> SCOPRI I NOSTRI GIOCHI</a>
          </div>
          <div className="hero-bottom-note"><span>EUROPA · ITALIA</span><i /> UNA COMMUNITY, MOLTI GIOCHI.</div>
        </div>
      </div>
      <div className="hero-index" aria-hidden="true"><span>01</span><i /> IL RISVEGLIO</div>
      <a className="hero-scroll" href="#lore"><span>SCORRI PER ENTRARE</span><i /></a>
    </section>
  );
}
