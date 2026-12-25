import Brand from './Brand.jsx';

const discordInvite = 'https://discord.gg/26kWMDbDf';
const facebookGroup = 'https://www.facebook.com/groups/1802707183851591';

export default function SiteFooter() {
  const sectionPrefix = window.location.pathname !== '/' && !window.location.pathname.startsWith('/admin') ? '/' : '';
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand compact />
        <p>COMMUNITY GAMING ITALIANA · MOLTI MONDI</p>
        <nav aria-label="Navigazione footer">
          <a href={`${sectionPrefix}#lore`}>LA COMMUNITY</a>
          <a href={`${sectionPrefix}#games`}>I GIOCHI</a>
          <a href="/news">NEWS</a>
          <a href={`${sectionPrefix}#raid`}>RAID WOW</a>
          <a href={`${sectionPrefix}#wow-rules`}>REGOLE WOW</a>
          <a href={discordInvite} target="_blank" rel="noreferrer">DISCORD ↗</a>
          <a className="footer-facebook" href={facebookGroup} target="_blank" rel="noreferrer" aria-label="Apri il gruppo Facebook Zombi Nation">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.55 21v-8.2h2.76l.41-3.2h-3.17V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.34-.14-2.55-.14-2.53 0-4.27 1.54-4.27 4.37V9.6H7.15v3.2h2.87V21h3.53Z" /></svg>
            FACEBOOK
          </a>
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
