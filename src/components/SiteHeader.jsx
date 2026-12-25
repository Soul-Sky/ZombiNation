import { useState } from 'react';
import Brand from './Brand.jsx';

const discordInvite = 'https://discord.gg/26kWMDbDf';
const facebookGroup = 'https://www.facebook.com/groups/1802707183851591';

const onSubPage = window.location.pathname !== '/' && !window.location.pathname.startsWith('/admin');
const sectionPrefix = onSubPage ? '/' : '';
const links = [
  ['LA COMMUNITY', `${sectionPrefix}#lore`],
  ['I GIOCHI', `${sectionPrefix}#games`],
  ['NEWS', '/news'],
  ['RAID WOW', `${sectionPrefix}#raid`],
  ['REGOLE WOW', `${sectionPrefix}#wow-rules`],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <Brand />
      <button
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span />
      </button>
      <nav id="main-navigation" className={menuOpen ? 'nav-open' : ''} aria-label="Navigazione principale">
        {links.map(([label, href]) => <a href={href} key={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-join" href={discordInvite} target="_blank" rel="noreferrer" onClick={closeMenu}>
          UNISCITI ALLA NATION <span aria-hidden="true">↗</span>
        </a>
        <a className="facebook-link" href={facebookGroup} target="_blank" rel="noreferrer" aria-label="Apri il gruppo Facebook Zombi Nation">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.55 21v-8.2h2.76l.41-3.2h-3.17V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.34-.14-2.55-.14-2.53 0-4.27 1.54-4.27 4.37V9.6H7.15v3.2h2.87V21h3.53Z" /></svg>
          <span>FACEBOOK</span>
        </a>
      </nav>
    </header>
  );
}
