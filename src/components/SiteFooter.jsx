import Brand from './Brand.jsx';

const discordInvite = 'https://discord.gg/26kWMDbDf';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand compact />
        <p>COMMUNITY ITALIANA · WORLD OF WARCRAFT: FOREVER</p>
        <nav aria-label="Navigazione footer">
          <a href="#lore">LA LEGGENDA</a>
          <a href="#guild">LA GILDA</a>
          <a href="#loot-dkp">LOOT E DKP</a>
          <a href={discordInvite} target="_blank" rel="noreferrer">DISCORD ↗</a>
        </nav>
        <a className="back-top" href="#top">TORNA SU ↑</a>
      </div>
      <div className="footer-legal">
        <span>© {new Date().getFullYear()} ZOMBI NATION · COMMUNITY FAN-MADE.</span>
        <span>WORLD OF WARCRAFT È UN MARCHIO DI BLIZZARD ENTERTAINMENT.</span>
      </div>
    </footer>
  );
}
