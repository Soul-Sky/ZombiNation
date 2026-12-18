export default function Brand({ compact = false }) {
  return (
    <a className={`brand${compact ? ' brand-compact' : ''}`} href="#top" aria-label="Zombi Nation, torna all'inizio">
      <span className="brand-mark" aria-hidden="true">
        <img src="/images/zombi-skull-logo.svg" alt="" width="512" height="512" />
      </span>
      <span className="brand-name"><b>ZOMBI</b><i>NATION</i></span>
    </a>
  );
}
