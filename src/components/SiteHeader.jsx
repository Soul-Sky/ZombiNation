import { useState } from 'react';
import Brand from './Brand.jsx';

const discordInvite = 'https://discord.gg/26kWMDbDf';

const links = [
  ['LA COMMUNITY', '#lore'],
  ['I GIOCHI', '#games'],
  ['REGOLE WOW', '#wow-rules'],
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
      </nav>
    </header>
  );
}
