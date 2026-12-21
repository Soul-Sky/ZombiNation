import { useEffect, useMemo, useState } from 'react';
import { useSiteContent } from '../content/siteContent.js';

const pad = (value) => String(value).padStart(2, '0');
const weekdays = ['LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB', 'DOM'];
const dateOnly = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

function localDateTime(date, time, end = false) {
  if (!date) return null;
  return new Date(`${date}T${time || (end ? '23:59' : '00:00')}`);
}

function formatDay(date) {
  return new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: '2-digit', month: 'long' }).format(date);
}

function scheduleFor(news, now) {
  if (news.scheduleMode === 'monthly') {
    const from = Math.min(31, Math.max(1, Number(news.dayFrom) || 1));
    const to = Math.min(31, Math.max(1, Number(news.dayTo) || 10));
    const timeFrom = news.startTime || '09:00';
    const timeTo = news.endTime || '23:59';
    const day = now.getDate();
    const wraps = from > to;
    const inDays = wraps ? day >= from || day <= to : day >= from && day <= to;
    const clock = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const afterStart = wraps ? day < from || day > from || day === from && clock >= timeFrom : day > from || day === from && clock >= timeFrom;
    const beforeEnd = wraps ? day > to || day < to || day === to && clock <= timeTo : day < to || day === to && clock <= timeTo;
    const active = inDays && afterStart && beforeEnd;
    const upcoming = !active && (wraps ? day > to && day < from || day === from && !afterStart : day < from || day === from && !afterStart);
    return { label: `OGNI MESE · ${pad(from)}–${pad(to)} · ${timeFrom}–${timeTo}`, status: active ? 'IN CORSO' : upcoming ? 'IN ARRIVO' : 'PROSSIMA FINESTRA', active, visible: true, order: pad(from) };
  }

  const start = localDateTime(news.startDate, news.startTime);
  const end = localDateTime(news.endDate || news.startDate, news.endTime, true);
  if (!start || !end || end < now) return { visible: false };
  const active = start <= now && now <= end;
  const startLabel = `${formatDay(start)} · ${news.startTime || '00:00'}`;
  const endLabel = `${formatDay(end)} · ${news.endTime || '23:59'}`;
  return { label: start.getTime() === end.getTime() ? startLabel : `DAL ${startLabel} AL ${endLabel}`, status: active ? 'IN CORSO' : 'IN ARRIVO', active, visible: true, order: news.startDate };
}

function scheduledOnDay(news, date) {
  if (news.scheduleMode === 'monthly') {
    const from = Number(news.dayFrom) || 1;
    const to = Number(news.dayTo) || 10;
    return from <= to ? date.getDate() >= from && date.getDate() <= to : date.getDate() >= from || date.getDate() <= to;
  }
  const day = dateOnly(date);
  return Boolean(news.startDate && day >= news.startDate && day <= (news.endDate || news.startDate));
}

function eventTime(news, date) {
  const isStart = news.scheduleMode === 'monthly'
    ? date.getDate() === Number(news.dayFrom)
    : dateOnly(date) === news.startDate;
  const isEnd = news.scheduleMode === 'monthly'
    ? date.getDate() === Number(news.dayTo)
    : dateOnly(date) === (news.endDate || news.startDate);
  if (isStart && isEnd) return `${news.startTime || '09:00'}–${news.endTime || '23:59'}`;
  if (isStart) return `DALLE ${news.startTime || '09:00'}`;
  if (isEnd) return `FINO ALLE ${news.endTime || '23:59'}`;
  return 'IN CORSO';
}

function Calendar({ items, month, onMonthChange }) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const dayCount = new Date(year, monthIndex + 1, 0).getDate();
  const slots = Math.ceil((offset + dayCount) / 7) * 7;
  const days = Array.from({ length: slots }, (_, index) => {
    const dayNumber = index - offset + 1;
    if (dayNumber < 1 || dayNumber > dayCount) return null;
    const date = new Date(year, monthIndex, dayNumber);
    return { date, entries: items.filter(({ news }) => scheduledOnDay(news, date)) };
  });
  const today = dateOnly(new Date());

  return <div className="news-calendar-wrap">
    <div className="news-calendar-head"><div><span className="news-kicker">CALENDARIO EDITORIALE</span><h2>{new Intl.DateTimeFormat('it-IT', { month: 'long', year: 'numeric' }).format(month)}</h2></div><div className="news-calendar-nav"><button type="button" aria-label="Mese precedente" onClick={() => onMonthChange(new Date(year, monthIndex - 1, 1))}>←</button><button type="button" onClick={() => onMonthChange(new Date(new Date().getFullYear(), new Date().getMonth(), 1))}>OGGI</button><button type="button" aria-label="Mese successivo" onClick={() => onMonthChange(new Date(year, monthIndex + 1, 1))}>→</button></div></div>
    <div className="news-calendar" role="grid" aria-label="Calendario delle news">
      {weekdays.map((day) => <div className="news-calendar-weekday" role="columnheader" key={day}>{day}</div>)}
      {days.map((cell, index) => cell ? <div className={`news-calendar-day${dateOnly(cell.date) === today ? ' is-today' : ''}`} role="gridcell" key={dateOnly(cell.date)}><span className="news-calendar-number">{cell.date.getDate()}</span><div className="news-calendar-events">{cell.entries.slice(0, 3).map(({ news, schedule }) => <div className={`news-calendar-event${schedule.active ? ' is-live' : ''}`} title={`${news.title} · ${eventTime(news, cell.date)}`} key={`${news.id}-${dateOnly(cell.date)}`}><b>{eventTime(news, cell.date)}</b><span>{news.title}</span></div>)}{cell.entries.length > 3 && <span className="news-calendar-more">+{cell.entries.length - 3} altre</span>}</div></div> : <div className="news-calendar-day is-empty" aria-hidden="true" key={`empty-${index}`} />)}
    </div>
  </div>;
}

export default function NewsSection({ standalone = false }) {
  const { content } = useSiteContent();
  const [now, setNow] = useState(() => new Date());
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);
  const items = useMemo(() => (content.news || [])
    .filter((news) => news.enabled !== false)
    .map((news) => ({ news, schedule: scheduleFor(news, now) }))
    .filter(({ schedule }) => schedule.visible)
    .sort((a, b) => Number(b.schedule.active) - Number(a.schedule.active) || String(a.schedule.order).localeCompare(String(b.schedule.order))), [content.news, now]);

  return (
    <section className={`news-section${standalone ? ' news-standalone' : ''}`} id={standalone ? 'news-list' : 'news'} aria-labelledby="news-title">
      <div className="news-shell">
        <div className="news-heading"><div><span className="news-kicker">ZOMBI NATION · COMUNICAZIONI</span>{standalone ? <h1 id="news-title">LE ULTIME <em>NEWS.</em></h1> : <h2 id="news-title">LE ULTIME <em>NEWS.</em></h2>}</div><p>Appuntamenti, aggiornamenti e novità della community.</p></div>
        <Calendar items={items} month={month} onMonthChange={setMonth} />
        {items.length ? <div className="news-grid">{items.map(({ news, schedule }) => <article className={`news-card${schedule.active ? ' news-card-active' : ''}`} key={news.id}><div className="news-card-top"><span className="news-date">{schedule.label}</span><span className="news-status">{schedule.status}</span></div><h2>{news.title}</h2><p className="news-summary">{news.summary}</p>{news.body && <p className="news-body">{news.body}</p>}</article>)}</div> : <div className="news-empty"><span>NESSUNA NEWS PROGRAMMATA</span><p>Le prossime comunicazioni della Nation compariranno qui.</p></div>}
      </div>
    </section>
  );
}
