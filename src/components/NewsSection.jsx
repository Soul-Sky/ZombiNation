import { useSiteContent } from '../content/siteContent.js';

const pad = (value) => String(value).padStart(2, '0');

function getSchedule(news, now) {
  if (news.scheduleMode === 'monthly') {
    const from = Math.min(31, Math.max(1, Number(news.dayFrom) || 1));
    const to = Math.min(31, Math.max(1, Number(news.dayTo) || 10));
    const active = from <= to ? now.getDate() >= from && now.getDate() <= to : now.getDate() >= from || now.getDate() <= to;
    const upcoming = !active && (from <= to ? now.getDate() < from : now.getDate() < from && now.getDate() > to);
    return { label: `DAL ${pad(from)} AL ${pad(to)} DI OGNI MESE`, status: active ? 'IN CORSO' : upcoming ? 'IN ARRIVO' : 'PROGRAMMATA', active, visible: true, order: from };
  }

  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const start = news.startDate || '';
  const end = news.endDate || news.startDate || '';
  const active = Boolean(start && end && start <= today && end >= today);
  const upcoming = Boolean(start && start > today);
  if (!active && !upcoming) return { visible: false };
  const fmt = (date) => date ? new Date(`${date}T12:00:00`).toLocaleDateString('it-IT', { day: '2-digit', month: 'short' }) : '—';
  return { label: start === end ? fmt(start) : `DAL ${fmt(start)} AL ${fmt(end)}`, status: active ? 'IN CORSO' : 'IN ARRIVO', active, visible: true, order: start };
}

export default function NewsSection({ standalone = false }) {
  const { content } = useSiteContent();
  const now = new Date();
  const items = (content.news || [])
    .filter((news) => news.enabled !== false)
    .map((news) => ({ news, schedule: getSchedule(news, now) }))
    .filter(({ schedule }) => schedule.visible)
    .sort((a, b) => Number(b.schedule.active) - Number(a.schedule.active) || String(a.schedule.order).localeCompare(String(b.schedule.order)));

  return (
    <section className={`news-section${standalone ? ' news-standalone' : ''}`} id={standalone ? 'news-list' : 'news'} aria-labelledby="news-title">
      <div className="news-shell">
        <div className="news-heading"><div><span className="news-kicker">ZOMBI NATION · COMUNICAZIONI</span>{standalone ? <h1 id="news-title">LE ULTIME <em>NEWS.</em></h1> : <h2 id="news-title">LE ULTIME <em>NEWS.</em></h2>}</div><p>Appuntamenti, aggiornamenti e novità della community.</p></div>
        {items.length ? <div className="news-grid">{items.map(({ news, schedule }) => <article className={`news-card${schedule.active ? ' news-card-active' : ''}`} key={news.id}><div className="news-card-top"><span className="news-date">{schedule.label}</span><span className="news-status">{schedule.status}</span></div><h2>{news.title}</h2><p className="news-summary">{news.summary}</p>{news.body && <p className="news-body">{news.body}</p>}</article>)}</div> : <div className="news-empty"><span>NESSUNA NEWS PROGRAMMATA</span><p>Le prossime comunicazioni della Nation compariranno qui.</p></div>}
      </div>
    </section>
  );
}
