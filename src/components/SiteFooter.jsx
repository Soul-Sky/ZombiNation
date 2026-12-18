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
        <nav className="footer-policy-links" aria-label="Informazioni legali">
          <a href="/legal.html#privacy">PRIVACY</a>
          <a href="/legal.html#cookies">COOKIE</a>
          <a href="/legal.html#terms">TERMINI</a>
        </nav>
        <span className="footer-credit">DEVELOPED BY <b>SOULSKYN</b></span>
      </div>
    </footer>
  );
}
