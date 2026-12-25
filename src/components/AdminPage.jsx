import { useEffect, useMemo, useState } from 'react';
import { apiRequest, defaultSiteContent } from '../content/siteContent.js';
import { RaidAdmin } from './RaidPortal.jsx';

const tokenKey = 'zombi-admin-session';
const labels = {
  'hero.kicker': 'Etichetta iniziale', 'hero.title': 'Titolo principale', 'hero.description': 'Descrizione iniziale', 'hero.join': 'Pulsante Discord', 'hero.discover': 'Pulsante scopri giochi',
  'about.quote': 'Frase della community', 'about.label': 'Etichetta sezione community', 'about.title': 'Titolo sezione community', 'about.description1': 'Descrizione community · paragrafo 1', 'about.description2': 'Descrizione community · paragrafo 2', 'about.link': 'Link esplora giochi',
  'games.label': 'Etichetta giochi', 'games.title': 'Titolo sezione giochi', 'games.description': 'Descrizione sezione giochi', 'games.wow.name': 'Nome World of Warcraft', 'games.wow.description': 'Descrizione World of Warcraft', 'games.aion.name': 'Nome Aion', 'games.aion.description': 'Descrizione Aion', 'games.other.name': 'Nome altri giochi', 'games.other.description': 'Descrizione altri giochi',
  'rules.label': 'Etichetta regolamento WoW', 'rules.title': 'Titolo regolamento WoW', 'rules.description': 'Introduzione regolamento WoW',
  'closing.label': 'Etichetta invito finale', 'closing.title': 'Titolo invito finale', 'closing.description': 'Descrizione invito finale', 'closing.join': 'Pulsante invito finale',
};

export default function AdminPage() {
  const [token, setToken] = useState(() => { try { return localStorage.getItem(tokenKey) || ''; } catch { return ''; } });
  const [content, setContent] = useState(defaultSiteContent);
  const [visits, setVisits] = useState(null);
  const [updatedAt, setUpdatedAt] = useState('');
  const [password, setPassword] = useState('');
  const [passwordChange, setPasswordChange] = useState({ currentPassword: '', newPassword: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [expanded, setExpanded] = useState('hero');

  async function loadAdmin(session = token) {
    const data = await apiRequest('admin', {}, session);
    setContent({ ...defaultSiteContent, ...data.content, text: { ...defaultSiteContent.text, ...data.content.text } });
    setVisits(data.totalVisits);
    setUpdatedAt(data.updatedAt);
  }

  useEffect(() => {
    if (!token) return;
    loadAdmin(token).catch((error) => { setMessage(error.message); setToken(''); try { localStorage.removeItem(tokenKey); } catch {} });
  // The token is the session key; one verification is needed on mount.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const groups = useMemo(() => {
    const result = new Map();
    for (const [key, value] of Object.entries(content.text || {})) {
      const [group] = key.split('.');
      if (!result.has(group)) result.set(group, []);
      result.get(group).push([key, value]);
    }
    return [...result.entries()];
  }, [content.text]);

  async function login(event) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const result = await apiRequest('login', { password });
      setToken(result.token); localStorage.setItem(tokenKey, result.token); setPassword('');
      await loadAdmin(result.token); setMessage('Accesso riuscito.');
    } catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  function updateText(key, value) { setContent((current) => ({ ...current, text: { ...current.text, [key]: value } })); }
  function updateRule(index, field, value) {
    setContent((current) => ({ ...current, rules: current.rules.map((rule, i) => i === index ? { ...rule, [field]: field === 'points' ? value.split('\n') : value } : rule) }));
  }
  function updateExtra(index, field, value) {
    setContent((current) => ({ ...current, extraSections: current.extraSections.map((item, i) => i === index ? { ...item, [field]: value } : item) }));
  }
  function updateGame(index, field, value) {
    setContent((current) => ({ ...current, games: current.games.map((game, i) => i === index ? { ...game, [field]: value } : game) }));
  }
  function updateNews(index, field, value) {
    setContent((current) => ({ ...current, news: (current.news || []).map((item, i) => i === index ? { ...item, [field]: value } : item) }));
  }

  async function save() {
    setBusy(true); setMessage('');
    try { await apiRequest('save', { content }, token); setMessage('Modifiche pubblicate sul sito.'); await loadAdmin(token); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function changePassword(event) {
    event.preventDefault(); setBusy(true); setMessage('');
    try { await apiRequest('change-password', passwordChange, token); setPasswordChange({ currentPassword: '', newPassword: '' }); localStorage.removeItem(tokenKey); setToken(''); setMessage('Password aggiornata. Accedi di nuovo con la nuova password.'); }
    catch (error) { setMessage(error.message); }
    finally { setBusy(false); }
  }

  async function logout() {
    try { await apiRequest('logout', {}, token); } catch {}
    localStorage.removeItem(tokenKey); setToken(''); setVisits(null);
  }

  if (!token) return (
    <main className="admin-page admin-login-page">
      <a className="admin-back" href="/">← TORNA AL SITO</a>
      <div className="admin-login-card"><span className="admin-eyebrow">ZOMBI NATION · AREA RISERVATA</span><h1>ACCESSO ADMIN</h1>
        <p>Accedi per aggiornare testi, descrizioni e contenuti della community.</p>
        <form onSubmit={login}><label>Password admin<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label><button className="admin-primary" disabled={busy}>{busy ? 'ACCESSO…' : 'ENTRA NEL PANNELLO'}</button></form>
        {message && <p className="admin-message" role="status">{message}</p>}
      </div>
    </main>
  );

  return (
    <main className="admin-page">
      <header className="admin-top"><div><a className="admin-back" href="/">← SITO</a><span className="admin-eyebrow">ZOMBI NATION · PANNELLO DI CONTROLLO</span><h1>AREA ADMIN</h1></div><button className="admin-secondary" onClick={logout}>ESCI</button></header>
      <section className="admin-stats"><span className="admin-eyebrow">VISITATORI</span><strong>{visits === null ? '—' : Number(visits).toLocaleString('it-IT')}</strong><span>Visite anonime registrate dal sito</span></section>
      <RaidAdmin token={token} />
      <div className="admin-editor-head"><div><h2>CONTENUTI DEL SITO</h2><p>Modifica i testi e salva per pubblicarli sulla home.</p></div><button className="admin-primary" onClick={save} disabled={busy}>{busy ? 'SALVATAGGIO…' : 'SALVA MODIFICHE'}</button></div>
      <div className="admin-groups">
        {groups.map(([group, entries]) => <section className="admin-panel" key={group}>
          <button className="admin-panel-toggle" onClick={() => setExpanded(expanded === group ? '' : group)} aria-expanded={expanded === group}><span>{group === 'hero' ? '01 · HERO' : group === 'about' ? '02 · COMMUNITY' : group === 'games' ? '03 · GIOCHI' : group === 'rules' ? '04 · REGOLAMENTO WOW' : '05 · INVITO FINALE'}</span><b>{expanded === group ? '−' : '+'}</b></button>
          {expanded === group && <div className="admin-fields">{entries.map(([key, value]) => <label key={key}>{labels[key] || key}<textarea rows={String(value).length > 100 ? 4 : 2} value={value} onChange={(event) => updateText(key, event.target.value)} /></label>)}</div>}
        </section>)}
        <section className="admin-panel"><button className="admin-panel-toggle" onClick={() => setExpanded(expanded === 'games' ? '' : 'games')} aria-expanded={expanded === 'games'}><span>06 · CASELLE DEI GIOCHI</span><b>{expanded === 'games' ? '−' : '+'}</b></button>
          {expanded === 'games' && <div className="admin-fields">{(content.games || []).map((game, index) => <fieldset className="admin-rule admin-game" key={game.id || index}><legend>{game.number || String(index + 1).padStart(2, '0')} · {game.title || 'NUOVO GIOCO'}</legend><div className="admin-game-fields"><label>Nome gioco<input value={game.title} onChange={(event) => updateGame(index, 'title', event.target.value)} /></label><label>Categoria<input value={game.category || ''} onChange={(event) => updateGame(index, 'category', event.target.value)} /></label><label>Etichetta in alto<input value={game.tag || ''} onChange={(event) => updateGame(index, 'tag', event.target.value)} /></label><label>Descrizione<textarea rows="3" value={game.description} onChange={(event) => updateGame(index, 'description', event.target.value)} /></label><label>Testo link<input value={game.action || ''} onChange={(event) => updateGame(index, 'action', event.target.value)} /></label><label>Destinazione link<input value={game.href || ''} onChange={(event) => updateGame(index, 'href', event.target.value)} placeholder="https://… oppure #sezione" /></label><label className="admin-checkbox"><input type="checkbox" checked={game.external !== false} onChange={(event) => updateGame(index, 'external', event.target.checked)} /> Apri link in una nuova scheda</label></div><button className="admin-delete" onClick={() => setContent((current) => ({ ...current, games: current.games.filter((_, i) => i !== index) }))}>RIMUOVI GIOCO</button></fieldset>)}<button className="admin-secondary" onClick={() => setContent((current) => ({ ...current, games: [...(current.games || []), { id: crypto.randomUUID(), number: String((current.games || []).length + 1).padStart(2, '0'), category: 'MULTIGAME', tag: 'NUOVO', title: 'NUOVO GIOCO', description: 'Scrivi la descrizione del gioco e della community.', action: 'TROVA I COMPAGNI', href: 'https://discord.gg/26kWMDbDf', external: true }] }))}>+ AGGIUNGI CASELLA GIOCO</button></div>}
        </section>
        <section className="admin-panel"><button className="admin-panel-toggle" onClick={() => setExpanded(expanded === 'news' ? '' : 'news')} aria-expanded={expanded === 'news'}><span>07 · NEWS E CALENDARIO</span><b>{expanded === 'news' ? '−' : '+'}</b></button>
          {expanded === 'news' && <div className="admin-fields">
            {(content.news || []).map((item, index) => <fieldset className="admin-rule admin-news" key={item.id || index}>
              <legend>NEWS {String(index + 1).padStart(2, '0')} · {item.title || 'SENZA TITOLO'}</legend>
              <label>Titolo<input value={item.title} onChange={(event) => updateNews(index, 'title', event.target.value)} /></label>
              <label>Riassunto<textarea rows="2" value={item.summary} onChange={(event) => updateNews(index, 'summary', event.target.value)} /></label>
              <label>Testo completo<textarea rows="4" value={item.body || ''} onChange={(event) => updateNews(index, 'body', event.target.value)} /></label>
              <label>Tipo di programmazione<select value={item.scheduleMode || 'monthly'} onChange={(event) => updateNews(index, 'scheduleMode', event.target.value)}><option value="monthly">Giorni ricorrenti ogni mese</option><option value="dates">Intervallo di date preciso</option></select></label>
              {item.scheduleMode === 'dates' ? <div className="admin-news-dates"><label>Pubblica dal<input type="date" value={item.startDate || ''} onChange={(event) => updateNews(index, 'startDate', event.target.value)} /></label><label>Ora di inizio<input type="time" value={item.startTime || ''} onChange={(event) => updateNews(index, 'startTime', event.target.value)} /></label><label>Fino al giorno<input type="date" value={item.endDate || ''} onChange={(event) => updateNews(index, 'endDate', event.target.value)} /></label><label>Ora di fine<input type="time" value={item.endTime || ''} onChange={(event) => updateNews(index, 'endTime', event.target.value)} /></label></div> : <div className="admin-news-dates"><label>Dal giorno del mese<input type="number" min="1" max="31" value={item.dayFrom ?? 1} onChange={(event) => updateNews(index, 'dayFrom', Number(event.target.value))} /></label><label>Ora di inizio<input type="time" value={item.startTime || '09:00'} onChange={(event) => updateNews(index, 'startTime', event.target.value)} /></label><label>Al giorno del mese<input type="number" min="1" max="31" value={item.dayTo ?? 10} onChange={(event) => updateNews(index, 'dayTo', Number(event.target.value))} /></label><label>Ora di fine<input type="time" value={item.endTime || '23:59'} onChange={(event) => updateNews(index, 'endTime', event.target.value)} /></label></div>}
              <label className="admin-checkbox"><input type="checkbox" checked={item.enabled !== false} onChange={(event) => updateNews(index, 'enabled', event.target.checked)} /> News attiva</label>
              <button className="admin-delete" onClick={() => setContent((current) => ({ ...current, news: (current.news || []).filter((_, i) => i !== index) }))}>RIMUOVI NEWS</button>
            </fieldset>)}
            <button className="admin-secondary" onClick={() => setContent((current) => ({ ...current, news: [...(current.news || []), { id: crypto.randomUUID(), title: 'Nuova news', summary: 'Scrivi un breve riassunto.', body: '', scheduleMode: 'monthly', dayFrom: 1, dayTo: 10, startTime: '09:00', endTime: '23:59', enabled: true }] }))}>+ CREA NEWS PROGRAMMATA</button>
          </div>}
        </section>
        <section className="admin-panel"><button className="admin-panel-toggle" onClick={() => setExpanded(expanded === 'rule-cards' ? '' : 'rule-cards')} aria-expanded={expanded === 'rule-cards'}><span>08 · SCHEDE DEL REGOLAMENTO</span><b>{expanded === 'rule-cards' ? '−' : '+'}</b></button>
          {expanded === 'rule-cards' && <div className="admin-fields">{content.rules.map((rule, index) => <fieldset className="admin-rule" key={rule.number}><legend>REGOLA {rule.number}</legend><label>Titolo<input value={rule.title} onChange={(event) => updateRule(index, 'title', event.target.value)} /></label><label>Descrizione<textarea rows="3" value={rule.text} onChange={(event) => updateRule(index, 'text', event.target.value)} /></label><label>Punti elenco · uno per riga<textarea rows={5} value={rule.points.join('\n')} onChange={(event) => updateRule(index, 'points', event.target.value)} /></label></fieldset>)}<button className="admin-secondary" onClick={() => setContent((current) => ({ ...current, rules: [...current.rules, { number: String(current.rules.length + 1).padStart(2, '0'), title: 'Nuova regola', text: 'Descrizione della regola.', points: ['Nuovo punto'] }] }))}>+ AGGIUNGI REGOLA</button></div>}
        </section>
        <section className="admin-panel"><button className="admin-panel-toggle" onClick={() => setExpanded(expanded === 'extra' ? '' : 'extra')} aria-expanded={expanded === 'extra'}><span>09 · CONTENUTI AGGIUNTIVI</span><b>{expanded === 'extra' ? '−' : '+'}</b></button>
          {expanded === 'extra' && <div className="admin-fields">{content.extraSections.map((item, index) => <fieldset className="admin-rule" key={item.id || index}><legend>CONTENUTO {index + 1}</legend><label>Titolo<input value={item.title} onChange={(event) => updateExtra(index, 'title', event.target.value)} /></label><label>Descrizione<textarea rows="3" value={item.description} onChange={(event) => updateExtra(index, 'description', event.target.value)} /></label><label>Posizione sul sito<select value={item.placement || 'games'} onChange={(event) => updateExtra(index, 'placement', event.target.value)}><option value="about">Dopo la presentazione community</option><option value="games">Nella sezione giochi</option><option value="rules">Dopo il regolamento WoW</option><option value="closing">Dopo l’invito finale</option></select></label><button className="admin-delete" onClick={() => setContent((current) => ({ ...current, extraSections: current.extraSections.filter((_, i) => i !== index) }))}>RIMUOVI</button></fieldset>)}<button className="admin-secondary" onClick={() => setContent((current) => ({ ...current, extraSections: [...current.extraSections, { id: crypto.randomUUID(), title: 'Nuovo contenuto', description: 'Scrivi qui una descrizione.', placement: 'games' }] }))}>+ AGGIUNGI CONTENUTO</button></div>}
        </section>
      </div>
      <form className="admin-password" onSubmit={changePassword}><div><span className="admin-eyebrow">SICUREZZA</span><h2>CAMBIA PASSWORD ADMIN</h2><p>Usa una password nuova di almeno 16 caratteri.</p></div><label>Password attuale<input type="password" autoComplete="current-password" value={passwordChange.currentPassword} onChange={(event) => setPasswordChange({ ...passwordChange, currentPassword: event.target.value })} required /></label><label>Nuova password<input type="password" autoComplete="new-password" minLength="16" value={passwordChange.newPassword} onChange={(event) => setPasswordChange({ ...passwordChange, newPassword: event.target.value })} required /></label><button className="admin-secondary" disabled={busy}>AGGIORNA PASSWORD</button></form>
      {message && <p className="admin-message" role="status">{message}</p>}
      {updatedAt && <p className="admin-updated">Ultimo salvataggio: {new Date(updatedAt).toLocaleString('it-IT')}</p>}
    </main>
  );
}
