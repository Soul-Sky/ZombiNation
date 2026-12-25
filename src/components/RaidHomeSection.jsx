import { useEffect, useState } from 'react';
import { apiRequest } from '../content/siteContent.js';

const formatDate = (value) => new Date(value).toLocaleString('it-IT', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function RaidHomeSection() {
  const [events, setEvents] = useState([]);
  useEffect(() => {
    let active = true;
    apiRequest('raid-public').then((result) => {
      if (active) setEvents((result.events || []).filter((event) => !['cancelled', 'completed'].includes(event.status)).slice(0, 3));
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  return <section className="raid-home section-shell" id="raid" data-reveal>
    <div className="raid-home-heading"><div><div className="section-label"><span>04</span><i /> WORLD OF WARCRAFT: FOREVER</div><h2>PROSSIMA<br /><em>ADUNATA.</em></h2></div><p>Raid ed eventi della gilda, organizzati insieme. Controlla il calendario e fai sapere allo staff se ci sarai.</p></div>
    <div className="raid-home-grid">{events.map((event) => <article className="raid-home-card" key={event.id}><div className="game-card-top"><span>{event.event_type.toUpperCase()} · ZOMBI NATION</span><span className="game-card-tag">{event.status === 'open' ? 'ISCRIZIONI APERTE' : 'ISCRIZIONI CHIUSE'}</span></div><h3>{event.title}</h3><time>{formatDate(event.starts_at)}</time>{event.description && <p>{event.description}</p>}</article>)}{events.length === 0 && <article className="raid-home-card raid-home-empty"><div className="game-card-top"><span>CALENDARIO GILDA</span><span className="game-card-tag">WOW FOREVER</span></div><h3>LA PROSSIMA SQUADRA SI FORMA QUI.</h3><p>Gli eventi raid saranno pubblicati in questa sezione. Entra nell’area membri per consultare il calendario e confermare la tua partecipazione.</p></article>}</div>
    <a className="raid-home-link" href="/raid">APRI CALENDARIO E AREA MEMBRI <span>↗</span></a>
  </section>;
}
