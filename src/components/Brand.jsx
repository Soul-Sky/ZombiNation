export default function Brand({ compact = false }) {
  return (
    <a className={`brand${compact ? ' brand-compact' : ''}`} href="#top" aria-label="Zombi Nation, torna all'inizio">
      <span className="brand-mark" aria-hidden="true">
        <img src="/images/zombi-skull-emblem.jpg" alt="" width="1024" height="1024" />
      </span>
      <span className="brand-name"><b>ZOMBI</b><i>NATION</i></span>
    </a>
  );
}
