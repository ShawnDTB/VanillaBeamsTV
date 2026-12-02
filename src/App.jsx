import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { Tv } from "lucide-react";
import { twitch } from "./creatorContent";
import HomePage from "./pages/Home";
import PerksPage from "./pages/Perks";
import PlayerGuidePage from "./pages/PlayerGuide";
import "./App.css";

function SiteHeader() {
  return (
    <header className="creator-header">
      <div className="mast-inner">
        <Link className="mast-brand" to="/" aria-label="VanillaBeamsTV home">
          <img src="/branding/Ice Cream VB.png" width="36" height="36" alt="" />
          VanillaBeams<span>TV</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/#watch">Watch</Link>
          <Link to="/#community">Community</Link>
          <a className="mast-twitch" href={twitch}><Tv size={16} /> Twitch</a>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
  return (
    <div className="site-shell">
      <a className="skip-link" href="#site-content">Skip to content</a>
      <SiteHeader />
      <div id="site-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/player-guide" element={<PlayerGuidePage />} />
          <Route path="/perks" element={<PerksPage />} />
        </Routes>
      </div>
    </div>
  );
}
