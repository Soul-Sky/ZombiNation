import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import { Legend, GameHub, WowRules, WhyJoin, Closing } from './components/CommunitySections.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import AudioControl from './components/AudioControl.jsx';
import AdminPage from './components/AdminPage.jsx';
import NewsPage from './components/NewsPage.jsx';
import NewsSection from './components/NewsSection.jsx';
import { SiteContentProvider } from './content/siteContent.js';
import { useSiteContent } from './content/siteContent.js';
import RaidPortal from './components/RaidPortal.jsx';
import RaidHomeSection from './components/RaidHomeSection.jsx';

gsap.registerPlugin(ScrollTrigger);

function HomePage() {
  const rootRef = useRef(null);
  const { content } = useSiteContent();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({ duration: 1.12, smoothWheel: true, wheelMultiplier: 0.9 });
    const tick = (time) => lenis.raf(time * 1000);
    const updateScrollTrigger = () => ScrollTrigger.update();
    lenis.on('scroll', updateScrollTrigger);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.to('.reading-line', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'max', scrub: 0.2 },
      });
      gsap.from('.hero-copy > *', { y: 18, duration: 0.65, stagger: 0.08, ease: 'power3.out', delay: 0.08 });
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(element, { y: 30, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
    }, rootRef);

    return () => {
      context.revert();
      lenis.off('scroll', updateScrollTrigger);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <main ref={rootRef} id="top">
      <div className="reading-line" aria-hidden="true" />
      <SiteHeader />
      <Hero />
      <Legend />
      <GameHub />
      <RaidHomeSection />
      {(content.news || []).some((item) => item.enabled !== false) && <NewsSection />}
      <WowRules />
      <WhyJoin />
      <Closing />
      <SiteFooter />
      <AudioControl />
    </main>
  );
}

export default function App() {
  if (window.location.pathname === '/admin' || window.location.pathname === '/admin/') return <AdminPage />;
  if (window.location.pathname === '/raid' || window.location.pathname === '/raid/') return <RaidPortal />;
  if (window.location.pathname === '/news' || window.location.pathname === '/news/') return <SiteContentProvider><NewsPage /></SiteContentProvider>;
  return <SiteContentProvider><HomePage /></SiteContentProvider>;
}
