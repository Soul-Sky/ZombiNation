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
        <span className="legend-side-note">UNA COMMUNITY ITALIANA · WOW: FOREVER</span>
        <p className="legend-quote">"Quando cala<br />l’oscurità,<br /><em>ci trovi insieme.</em>"</p>
      </div>
      <div className="legend-copy" data-reveal>
        <SectionLabel index="01">LA LEGGENDA</SectionLabel>
        <h2 id="legend-title">UNA STORIA CHE<br />SI SCRIVE <span>INSIEME.</span></h2>
        <p>Zombi Nation è una community italiana dedicata a WoW: Forever, nata per condividere avventure, costruire legami e vivere il gioco in compagnia.</p>
        <p>Non c’è una lore ufficiale da imparare: l’identità della Nation prende forma dalle persone che la compongono e dalle esperienze che scelgono di condividere.</p>
        <a className="under-link" href="#guild">SCOPRI LA COMMUNITY <span aria-hidden="true">↘</span></a>
      </div>
    </section>
  );
}

export function Guild() {
  return (
    <section className="guild" id="guild" aria-labelledby="guild-title">
      <div className="section-shell">
        <div className="guild-heading" data-reveal>
          <div>
            <SectionLabel index="02">LA GILDA</SectionLabel>
            <h2 id="guild-title">IL MONDO SI AFFRONTA<br /><span>MEGLIO INSIEME.</span></h2>
          </div>
          <p>Un punto d’incontro per giocare, imparare e organizzare le prossime avventure. I dettagli pratici saranno aggiornati quando definiti dalla gilda.</p>
        </div>
        <div className="guild-activity" data-reveal>
          <span className="guild-activity-label">AMBITI DI GIOCO</span>
          <div className="guild-activity-list">
            <div><span>01</span><strong>PvE</strong><i>Dungeon · Raid</i></div>
            <div><span>02</span><strong>PvP</strong><i>Attività di gruppo</i></div>
            <div><span>03</span><strong>Community</strong><i>Collaborazione · Condivisione</i></div>
          </div>
          <p className="guild-note">Calendario, requisiti e regole non sono ancora pubblicati. Qui troverai le informazioni verificate dalla gilda.</p>
        </div>
      </div>
    </section>
  );
}

export function LootDkp() {
  return (
    <section className="loot section-shell" id="loot-dkp" aria-labelledby="loot-title">
      <div className="loot-heading" data-reveal>
        <SectionLabel index="03">ORGANIZZAZIONE DEL BOTTINO</SectionLabel>
        <h2 id="loot-title">IL VALORE È<br /><span>NEL GIOCO DI SQUADRA.</span></h2>
        <p>Loot e DKP avranno uno spazio chiaro e consultabile. Il sistema è ancora da definire con la gilda: regole, punteggi e criteri di assegnazione verranno pubblicati solo dopo la decisione condivisa.</p>
      </div>
      <div className="loot-ledger" data-reveal>
        <div className="ledger-top"><span>STATO DEL SISTEMA</span><span className="status-mark"><i /> IN DEFINIZIONE</span></div>
        <div className="ledger-row"><span className="ledger-number">01</span><div><h3>LOOT</h3><p>Modalità di distribuzione da concordare.</p></div><b>DA DEFINIRE</b></div>
        <div className="ledger-row"><span className="ledger-number">02</span><div><h3>DKP</h3><p>Regole e criteri non ancora pubblicati.</p></div><b>DA DEFINIRE</b></div>
        <p className="ledger-footnote">Nessun punteggio, formula o requisito è attivo in questa fase.</p>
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
