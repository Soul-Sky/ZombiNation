import SiteHeader from './SiteHeader.jsx';
import SiteFooter from './SiteFooter.jsx';
import AudioControl from './AudioControl.jsx';
import NewsSection from './NewsSection.jsx';

export default function NewsPage() {
  return <main className="news-page" id="top"><SiteHeader /><NewsSection standalone /><SiteFooter /><AudioControl /></main>;
}
