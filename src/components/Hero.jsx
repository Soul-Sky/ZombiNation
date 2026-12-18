import ParticleField from './ParticleField.jsx';

const discordInvite = 'https://discord.gg/26kWMDbDf';

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11" /></svg>;
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-castle"><img src="/images/zombie-reach-scene.jpg" alt="" /></div>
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
          <div className="hero-kicker"><span className="live-dot" /> COMMUNITY ITALIANA <i>·</i> WORLD OF WARCRAFT: FOREVER</div>
          <h1 className="hero-title" id="hero-title">IL BUIO<br /><span>HA UN</span><br /><em>NOME.</em></h1>
          <p className="hero-lede">Non siamo eroi. Non siamo santi. Siamo quelli che restano quando cala l’oscurità. Una community italiana nata per condividere avventure, costruire legami e vivere insieme il mondo di Azeroth.</p>
          <div className="hero-cta-row">
            <a className="cta-primary" href={discordInvite} target="_blank" rel="noreferrer">
              <span>ENTRA NELLA NATION</span><Arrow />
            </a>
            <a className="cta-discover" href="#lore"><span className="play-mark" aria-hidden="true">↓</span> SCOPRI IL NOSTRO MONDO</a>
          </div>
          <div className="hero-bottom-note"><span>EUROPA · ITALIA</span><i /> UNA COMMUNITY, MOLTE STORIE.</div>
        </div>
      </div>
      <div className="hero-index" aria-hidden="true"><span>01</span><i /> IL RISVEGLIO</div>
      <a className="hero-scroll" href="#lore"><span>SCORRI PER ENTRARE</span><i /></a>
    </section>
  );
}
