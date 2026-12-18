import Brand from './Brand.jsx';

const discordInvite = 'https://discord.gg/26kWMDbDf';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand compact />
        <p>COMMUNITY GAMING ITALIANA · MOLTI MONDI</p>
        <nav aria-label="Navigazione footer">
          <a href="#lore">LA COMMUNITY</a>
          <a href="#games">I GIOCHI</a>
          <a href="#wow-rules">REGOLE WOW</a>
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
