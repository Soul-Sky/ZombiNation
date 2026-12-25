import { useSiteContent } from '../content/siteContent.js';

const discordInvite = 'https://discord.gg/26kWMDbDf';

export function SectionLabel({ index, children }) {
  return <div className="section-label"><span>{index}</span><i aria-hidden="true" />{children}</div>;
}

export function CustomContentCards({ placement }) {
  const { content } = useSiteContent();
  const cards = (content.extraSections || []).filter((item) => (item.placement || 'games') === placement);
  if (!cards.length) return null;
  return <div className={`extra-content-grid${placement === 'games' ? ' extra-content-in-games' : ''}`}>{cards.map((item, index) => <article className="extra-content-card" key={item.id || index}><span>COMMUNITY · NATION</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>;
}

function AccentHeading({ id, value }) {
  const sentences = value.trim().split(/(?<=[.!?])\s+/);
  const words = value.trim().split(/\s+/);
  const split = sentences.length > 1
    ? [sentences[0], sentences.slice(1).join(' ')]
    : [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')];
  return <h2 id={id}>{split[0]}<br /><span>{split[1]}</span></h2>;
}

export function Legend() {
  const { content } = useSiteContent();
  const text = content.text;
  return <>
    <section className="legend section-shell" id="lore" aria-labelledby="legend-title">
      <div className="legend-composition" data-reveal>
        <div className="legend-mark"><img src="/images/zombi-skull-emblem.jpg" alt="" width="1024" height="1024" loading="lazy" /></div>
        <span className="legend-orbit orbit-one" /><span className="legend-orbit orbit-two" />
        <span className="legend-side-note">COMMUNITY GAMING ITALIANA</span>
        <p className="legend-quote">“{text['about.quote']}”</p>
      </div>
      <div className="legend-copy" data-reveal>
        <SectionLabel index="01">{text['about.label']}</SectionLabel>
        <AccentHeading id="legend-title" value={text['about.title']} />
        <p>{text['about.description1']}</p>
        <p>{text['about.description2']}</p>
        <a className="under-link" href="#games">{text['about.link']} <span aria-hidden="true">↘</span></a>
      </div>
    </section>
    <CustomContentCards placement="about" />
  </>;
}

export function GameHub() {
  const { content } = useSiteContent();
  const text = content.text;
  const games = content.games || [];
  return (
    <section className="games-section" id="games" aria-labelledby="games-title">
      <div className="section-shell">
        <div className="games-heading" data-reveal>
          <div>
            <SectionLabel index="02">{text['games.label']}</SectionLabel>
            <AccentHeading id="games-title" value={text['games.title']} />
          </div>
          <p>{text['games.description']}</p>
        </div>
        <div className="game-grid">
          {games.map((game, index) => <article className={`game-card${game.featured ? ' game-card-featured' : ''}`} data-reveal key={game.id || index}>
            <div className="game-card-top"><span>{game.number || String(index + 1).padStart(2, '0')} · {game.category || 'MULTIGAME'}</span><span className={game.featured ? 'game-card-tag' : 'game-card-mark'}>{game.tag || 'NATION'}</span></div>
            <h3>{game.title}</h3>
            <p>{game.description}</p>
            <a href={game.href || 'https://discord.gg/26kWMDbDf'} target={game.external === false ? undefined : '_blank'} rel={game.external === false ? undefined : 'noreferrer'}>{game.action || 'TROVA I COMPAGNI'} <span aria-hidden="true">{game.external === false ? '↘' : '↗'}</span></a>
          </article>)}
        </div>
        <CustomContentCards placement="games" />
      </div>
    </section>
  );
}

export function WowRules() {
  const { content } = useSiteContent();
  const text = content.text;
  return <>
    <section className="wow-rules-section" id="wow-rules" aria-labelledby="wow-rules-title">
      <div className="section-shell">
        <div className="wow-rules-heading" data-reveal>
          <SectionLabel index="03">{text['rules.label']}</SectionLabel>
          <AccentHeading id="wow-rules-title" value={text['rules.title']} />
          <p>{text['rules.description']}</p>
        </div>
        <div className="rules-grid">
          {content.rules.map((rule) => (
            <article className="rule-card" key={rule.number} data-reveal>
              <div className="rule-card-top"><span>{rule.number}</span><i aria-hidden="true" /></div>
              <h3>{rule.title}</h3>
              <p>{rule.text}</p>
              <ul>{rule.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
          <article className="rule-card rule-card-sanctions" data-reveal>
            <div className="rule-card-top"><span>09</span><i aria-hidden="true" /></div>
            <h3>Provvedimenti disciplinari</h3>
            <p>Le misure vengono valutate dallo Staff in base alla gravità e alla situazione, con l’obiettivo di tutelare la gilda e i suoi membri.</p>
            <ol><li>Richiamo verbale.</li><li>Avvertimento ufficiale.</li><li>Sospensione temporanea dalle attività.</li><li>Espulsione nei casi gravi o di comportamenti ripetuti.</li></ol>
          </article>
        </div>
      </div>
    </section>
    <CustomContentCards placement="rules" />
  </>;
}

const reasons = [
  ['01', 'Community italiana', 'Gioca e parla con persone che condividono la tua lingua.'],
  ['02', 'Avventure condivise', 'Le imprese del gioco diventano ricordi vissuti insieme.'],
  ['03', 'Collaborazione', 'Imparare, contribuire e migliorare come gruppo.'],
  ['04', 'Un posto nella Nation', 'Conosci altri giocatori e trova il tuo spazio nella community.'],
];

export function WhyJoin() {
  return (
    <section className="reasons section-shell" aria-labelledby="reasons-title">
      <div className="reasons-heading" data-reveal>
        <SectionLabel index="04">PERCHÉ UNIRSI</SectionLabel>
        <h2 id="reasons-title">NON SERVE<br />UNA RAGIONE SOLA.</h2>
        <p>Porta la tua voglia di giocare. Il resto si costruisce insieme.</p>
      </div>
      <ol className="reasons-list">
        {reasons.map(([number, title, copy]) => (
          <li key={number} data-reveal>
            <span className="reason-number">{number}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
            <span className="reason-glyph" aria-hidden="true">↗</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Closing() {
  const { content } = useSiteContent();
  const text = content.text;
  return <>
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-art" aria-hidden="true"><img src="/images/zombi-mascot.webp" alt="" width="1600" height="2133" loading="lazy" /></div>
      <img className="closing-emblem" src="/images/alliance-lion-emblem.png" alt="" aria-hidden="true" width="322" height="600" />
      <div className="closing-aura" aria-hidden="true" />
      <div className="closing-content" data-reveal>
        <SectionLabel index="05">{text['closing.label']}</SectionLabel>
        <AccentHeading id="closing-title" value={text['closing.title']} />
        <p>{text['closing.description']}</p>
        <a className="cta-primary cta-large" href={discordInvite} target="_blank" rel="noreferrer">
          <span>{text['closing.join']}</span><span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
    <CustomContentCards placement="closing" />
  </>;
}
