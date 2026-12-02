import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Heart, MessageCircle, MoonStar, Play, Radio, Route, Sparkles, Tv, X, Zap } from "lucide-react";
import { discord, moments, profiles, twitch } from "../creatorContent";
import { useStreamStatus } from "../useStreamStatus";
import "./Home.css";

const featured = moments.find((item) => item.featured);
const platforms = ["All", ...Object.keys(profiles)];

function StreamButton({ live }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  function watch(event) {
    // Phones and modified clicks go directly to Twitch. Its embedded player needs 400 × 300.
    if (!window.matchMedia("(min-width: 540px) and (min-height: 430px)").matches ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.current.showModal();
    setOpen(true);
  }
  return <>
    <a className={live ? "action solid" : "action outline"} href={twitch} onClick={watch}><Tv size={18}/>{live ? "Watch live" : "Watch on Twitch"}</a>
    <dialog ref={dialog} className="stream-dialog" aria-labelledby="stream-name" onClose={() => setOpen(false)}>
      <div className="stream-dialog-head"><h2 id="stream-name">Vanilla on Twitch</h2><button aria-label="Close player" onClick={() => dialog.current.close()}><X/></button></div>
      {open && <iframe title="VanillaBeamsTV Twitch player" src={`https://player.twitch.tv/?channel=vanillabeamstv&parent=${encodeURIComponent(location.hostname)}&autoplay=true&muted=true`} allow="autoplay; fullscreen" allowFullScreen/>}
      <a href={twitch}>Open on Twitch</a>
    </dialog>
  </>;
}

function Cover({ item }) {
  const [failed, setFailed] = useState(false);
  const shapes = {
    clock: <div className="clock-digits">4:00 <small>AM</small></div>,
    cards: <div className="card-pair"><i>♦</i><i>♥</i></div>,
    moon: <MoonStar size={64}/>, beams: <span className="beam-type">nice beams.</span>,
    photo: <div className="generator"><Zap size={48}/><span>2v8</span></div>,
    route: <Route size={65}/>,
  };
  return <div className={`moment-cover cover-${item.art}`} aria-hidden="true">
    {shapes[item.art]}
    {item.poster && !failed && <img loading="lazy" src={item.poster} alt="" onError={() => setFailed(true)}/>}
    <span className="cover-glyph">{item.format === "Photo" ? <Camera size={17}/> : <Play size={16} fill="currentColor"/>}</span>
  </div>;
}

function embedUrl(href, platform) {
  const url = new URL(href);
  if (platform === "TikTok") return "https://www.tiktok.com/player/v1/" + url.pathname.split("/").filter(Boolean).pop();
  if (platform === "YouTube") {
    const id = url.searchParams.get("v") ?? url.pathname.split("/").pop();
    return "https://www.youtube-nocookie.com/embed/" + id;
  }
  const [, type, id] = url.pathname.split("/").filter(Boolean);
  return `https://www.instagram.com/${type}/${id}/embed/`;
}

function WatchShelf({ showMoment }) {
  const [platform, setPlatform] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const matching = moments.filter((item) => platform === "All" || item.links[platform]);
  const visible = expanded || platform !== "All" ? matching : matching.slice(0, 3);
  return <section className="watch-shelf" id="watch" aria-labelledby="watch-title">
    <div className="creator-wrap">
      <div className="shelf-top"><h2 id="watch-title">From the stream<span>.</span></h2>
        <div className="filters" role="group" aria-label="Filter posts by platform">
          {platforms.map((name) => <button key={name} type="button" aria-pressed={name === platform} onClick={() => setPlatform(name)}>{name}</button>)}
        </div>
      </div>
      <div className="moment-grid">
        {visible.map((item) => {
          const primary = platform === "All" ? Object.keys(item.links)[0] : platform;
          return <article key={item.id} className="moment">
            <a href={item.links[primary]} onClick={(event) => showMoment(event, item, primary)} aria-label={`${item.title} on ${primary}`}><Cover item={item}/></a>
            <p className="moment-meta">{item.game} <span> / </span> {item.format}</p>
            <h3><a href={item.links[primary]} onClick={(event) => showMoment(event, item, primary)}>{item.title}</a></h3>
            <div className="moment-links">{Object.entries(item.links).map(([name, href]) =>
              <a key={name} href={href}>{item.format === "Photo" ? "See post on " : "Watch on "}{name}</a>)}
              {item.previous && <a href={item.previous}>Start with part 1</a>}
            </div>
          </article>;
        })}
      </div>
      {platform === "All" && matching.length > 3 && <button className="more-posts" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Show fewer posts" : "More from Vanilla"}</button>}
    </div>
  </section>;
}

export default function HomePage() {
  const status = useStreamStatus();
  const [origin] = useState(() => {
    const tag = new URLSearchParams(location.search).get("utm_source");
    return tag === "ig" || tag === "instagram" ? "Instagram" : "TikTok";
  });
  const viewer = useRef(null);
  const [selection, setSelection] = useState(null);
  function showMoment(event, item, platform) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.current?.showModal) return;
    event.preventDefault();
    setSelection({ item, platform });
    viewer.current.showModal();
  }
  const featurePlatform = featured.links[origin] ? origin : Object.keys(featured.links)[0];
  return <main className="creator-home">
    <section className="welcome" aria-labelledby="welcome-title"><div className="creator-wrap welcome-grid">
      <div className="welcome-copy">
        <h1 id="welcome-title">hey, I’m<br/><em>Vanilla<span>.</span></em></h1>
        <p>Usually trying to get us both out in Dead by Daylight. Sometimes losing it with my duo in Marvel Rivals.</p>
        <div className="welcome-actions">
          {status === "live" ? <StreamButton live/> : <a className="action solid" href={featured.links[featurePlatform]} onClick={(event) => showMoment(event, featured, featurePlatform)}><Play size={16} fill="currentColor"/>{featured.buttonLabel ?? featured.title}</a>}
          {status === "live" ? <a className="action outline" href="#watch">Browse clips</a> : status === "offline" ? <a className="action outline" href={twitch + "/videos"}><Tv size={17}/>Twitch replays</a> : <StreamButton live={false}/>}
        </div>
      </div>
      <figure className="mascot-print">
        <div className="cone-art">
          <span className="ink-swipe" aria-hidden="true"/>
          <span className="print-spark" aria-hidden="true">✦</span>
          <img src="/branding/blindfold-cone.webp" alt="Vanilla’s smiling soft-serve cone wearing a purple blindfold" width="388" height="540" fetchPriority="high"/>
        </div>
        <figcaption><Radio size={16} aria-hidden="true"/><a href={twitch} aria-live="polite">{status === "live" ? "Live on Twitch" : status === "offline" ? "Offline · Twitch" : "Twitch channel"}</a></figcaption>
      </figure>
    </div></section>
    <WatchShelf showMoment={showMoment}/>
    <dialog ref={viewer} className={`moment-dialog ${selection?.item.art === "moon" ? "wide-player" : ""}`} aria-labelledby="moment-viewer-title" onClose={() => setSelection(null)}>
      {selection && <>
        <div className="stream-dialog-head"><h2 id="moment-viewer-title">{selection.item.title}</h2><button autoFocus aria-label="Close post" onClick={() => viewer.current.close()}><X/></button></div>
        <div className="originals">{Object.entries(selection.item.links).map(([name, href]) => <a key={name} href={href}>Open on {name}</a>)}</div>
        <iframe title={`${selection.item.title} on ${selection.platform}`} src={embedUrl(selection.item.links[selection.platform], selection.platform)} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
      </>}
    </dialog>
    <section className="community" id="community" aria-labelledby="community-title"><div className="creator-wrap community-grid">
      <div className="community-intro"><div className="community-signature"><img src="/branding/rudolph-butterfly.webp" width="80" height="74" loading="lazy" alt="Vanilla’s sleepy Rudolph butterfly event emote"/><h2 id="community-title">After stream<span>.</span></h2></div><p>Hang out in Discord between streams. Swing by Twitch chat to earn Vanilla Extract, our channel points.</p><a className="action solid" href={discord}><MessageCircle size={17}/>Join the Discord</a></div>
      <div className="smp"><h3>Play on the Minecraft SMP</h3><p>Java &amp; Bedrock crossplay</p><code>play.vanillabeams.tv</code><p>Bedrock port 19132</p>
        <div className="smp-links"><Link to="/player-guide">Player guide</Link><Link to="/perks">Rank perks</Link><a href="https://vanillabeams.tv/map">World map</a></div>
      </div>
    </div></section>
    <footer className="creator-footer" id="support"><div className="creator-wrap foot-inner"><span><Sparkles size={16}/> VanillaBeamsTV</span><div>{Object.entries(profiles).map(([name, url]) => <a key={name} href={url}>{name}</a>)}<a href="https://www.twitch.tv/subs/vanillabeamstv"><Heart size={14}/>Subscribe</a></div></div></footer>
  </main>;
}
