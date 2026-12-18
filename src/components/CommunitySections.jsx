const discordInvite = 'https://discord.gg/26kWMDbDf';

export function SectionLabel({ index, children }) {
  return <div className="section-label"><span>{index}</span><i aria-hidden="true" />{children}</div>;
}

export function Legend() {
  return (
    <section className="legend section-shell" id="lore" aria-labelledby="legend-title">
      <div className="legend-composition" data-reveal>
        <div className="legend-mark"><img src="/images/zombi-skull-emblem.jpg" alt="" width="1024" height="1024" loading="lazy" /></div>
        <span className="legend-orbit orbit-one" /><span className="legend-orbit orbit-two" />
        <span className="legend-side-note">COMMUNITY GAMING ITALIANA</span>
        <p className="legend-quote">"Quando cala<br />l’oscurità,<br /><em>ci trovi insieme.</em>"</p>
      </div>
      <div className="legend-copy" data-reveal>
        <SectionLabel index="01">CHI SIAMO</SectionLabel>
        <h2 id="legend-title">UNA COMMUNITY.<br /><span>MOLTI MONDI.</span></h2>
        <p>Zombi Nation è una community italiana per chi ama giocare insieme. Ci incontriamo su World of Warcraft: Forever, Aion 2 e tanti altri titoli.</p>
        <p>Ogni gioco ha il suo spazio e le sue attività; il rispetto, la collaborazione e il piacere di condividere restano gli stessi.</p>
        <a className="under-link" href="#games">ESPLORA I GIOCHI <span aria-hidden="true">↘</span></a>
      </div>
    </section>
  );
}

export function GameHub() {
  return (
    <section className="games-section" id="games" aria-labelledby="games-title">
      <div className="section-shell">
        <div className="games-heading" data-reveal>
          <div>
            <SectionLabel index="02">I GIOCHI DELLA NATION</SectionLabel>
            <h2 id="games-title">TANTI MONDI.<br /><span>UNA SOLA COMMUNITY.</span></h2>
          </div>
          <p>Entra nel mondo che preferisci, trova compagni di gioco e organizza le tue prossime avventure con la Nation.</p>
        </div>
        <div className="game-grid">
          <article className="game-card game-card-featured" data-reveal>
            <div className="game-card-top"><span>01 · MMORPG</span><span className="game-card-tag">REGOLAMENTO DISPONIBILE</span></div>
            <h3>WORLD OF<br /><span>WARCRAFT: FOREVER</span></h3>
            <p>Gilda MID-CORE: PvE, PvP, raid, boss, siege ed eventi. Una squadra che cresce con impegno e collaborazione.</p>
            <a href="#wow-rules">LEGGI IL REGOLAMENTO <span aria-hidden="true">↘</span></a>
          </article>
          <article className="game-card" data-reveal>
            <div className="game-card-top"><span>02 · MMORPG</span><span className="game-card-mark">AION</span></div>
            <h3>AION <span>2</span></h3>
            <p>Un altro mondo da vivere insieme. Gruppi e attività si coordinano nei canali Discord della Nation.</p>
            <a href="https://discord.gg/26kWMDbDf" target="_blank" rel="noreferrer">TROVA I COMPAGNI <span aria-hidden="true">↗</span></a>
          </article>
          <article className="game-card" data-reveal>
            <div className="game-card-top"><span>03 · MULTIGAME</span><span className="game-card-mark">∞</span></div>
            <h3>ALTRI<br /><span>GIOCHI</span></h3>
            <p>La community va oltre un singolo titolo: condividi nuove avventure e trova altri giocatori con i tuoi stessi interessi.</p>
            <a href="https://discord.gg/26kWMDbDf" target="_blank" rel="noreferrer">PARTECIPA SU DISCORD <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </div>
    </section>
  );
}

const wowRules = [
  {
    number: '01', title: 'Filosofia MID-CORE',
    text: 'Cerchiamo giocatori attivi, collaborativi e interessati a crescere insieme. Il gioco non è un obbligo: chiediamo serietà, partecipazione e rispetto degli impegni presi.',
    points: ['Migliorare e far crescere la gilda insieme.', 'Partecipare ai contenuti PvE e PvP, agli eventi e alle attività di alleanza.', 'Valorizzare impegno, attività e disponibilità.'],
  },
  {
    number: '02', title: 'Rispetto e collaborazione',
    text: 'Ogni membro contribuisce a un ambiente accogliente e corretto, in gilda, in alleanza e su Discord.',
    points: ['Niente insulti, provocazioni o comportamenti tossici.', 'Evita polemiche inutili e rispetta le decisioni dello Staff e dei responsabili evento.', 'Aiuta i nuovi arrivati e condividi informazioni, strategie e risorse.'],
  },
  {
    number: '03', title: 'Presenza e comunicazione',
    text: 'È gradita una presenza regolare, compatibilmente con gli impegni personali. Non è richiesta la presenza quotidiana.',
    points: ['Partecipa, quando puoi, agli eventi organizzati.', 'Avvisa lo Staff se prevedi un’assenza prolungata.', 'La mancata partecipazione senza comunicazioni può portare lo Staff a valutare un eventuale allontanamento.'],
  },
  {
    number: '04', title: 'Raid, boss ed eventi PvE',
    text: 'Gli eventi di gruppo richiedono preparazione, ascolto e attenzione alle indicazioni di chi li organizza.',
    points: ['Rispetta gli orari e presentati con equipaggiamento adeguato.', 'Segui strategie e indicazioni dei responsabili.', 'Privilegia collaborazione e risultato collettivo rispetto alle iniziative individuali.'],
  },
  {
    number: '05', title: 'PvP, siege e alleanze',
    text: 'La partecipazione alle attività PvP e agli eventi di alleanza è fortemente incoraggiata.',
    points: ['Segui le direttive dei Raid Leader durante le azioni coordinate.', 'Rispetta alleanze e accordi stabiliti.', 'Evita iniziative autonome che compromettano la strategia comune.'],
  },
  {
    number: '06', title: 'Loot trasparente',
    text: 'Le assegnazioni considerano utilità per il personaggio e per la gilda, attività e partecipazione.',
    points: ['Si cerca una rotazione equa, evitando che i drop vadano sempre alle stesse persone.', 'Non trasformare l’assegnazione degli oggetti in litigi: la decisione finale spetta ai responsabili del loot.', 'Il regolamento non stabilisce un sistema DKP né formule o punteggi: non viene presentato come attivo.'],
  },
  {
    number: '07', title: 'Discord e coordinamento',
    text: 'Discord è il punto di riferimento per organizzare le attività e ricevere le comunicazioni della gilda.',
    points: ['Leggi annunci e comunicazioni ufficiali.', 'Durante raid, siege ed eventi organizzati, renditi disponibile al vocale.', 'Mantieni un comportamento corretto nei canali e collabora con lo Staff.'],
  },
  {
    number: '08', title: 'Ruoli e responsabilità',
    text: 'La gestione è condivisa secondo ruoli e responsabilità chiari.',
    points: ['Guild Leader: gestione generale e decisioni strategiche.', 'Officer: supporto alla gestione e applicazione del regolamento.', 'Raid Leader: organizzazione e direzione degli eventi.', 'Membri: partecipazione, collaborazione e rispetto delle regole.'],
  },
];

export function WowRules() {
  return (
    <section className="wow-rules-section" id="wow-rules" aria-labelledby="wow-rules-title">
      <div className="section-shell">
        <div className="wow-rules-heading" data-reveal>
          <SectionLabel index="03">WORLD OF WARCRAFT: FOREVER · REGOLAMENTO</SectionLabel>
          <h2 id="wow-rules-title">SI CRESCE INSIEME.<br /><span>SI COMBATTE INSIEME.</span></h2>
          <p>Una gilda MID-CORE: niente obbligo di presenza quotidiana, ma rispetto degli impegni, spirito di squadra e comunicazione. Queste regole riuniscono i principi condivisi per le attività di WoW.</p>
        </div>
        <div className="rules-grid">
          {wowRules.map((rule) => (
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
  );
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
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-art" aria-hidden="true"><img src="/images/zombi-mascot.webp" alt="" width="1600" height="2133" loading="lazy" /></div>
      <div className="closing-aura" aria-hidden="true" />
      <div className="closing-content" data-reveal>
        <SectionLabel index="05">LA NATION TI ASPETTA</SectionLabel>
        <h2 id="closing-title">IL BUIO<br /><span>È CASA.</span></h2>
        <p>Il prossimo viaggio potrebbe iniziare proprio qui.</p>
        <a className="cta-primary cta-large" href={discordInvite} target="_blank" rel="noreferrer">
          <span>UNISCITI ALLA NATION</span><span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
