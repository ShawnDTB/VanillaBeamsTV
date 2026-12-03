import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Heart, MessageCircle, MoonStar, Play, Radio, Route, Sparkles, Tv, X, Zap } from "lucide-react";
import { discord, moments, profiles, twitch } from "../creatorContent";
import { useStreamStatus } from "../useStreamStatus";
import "./Home.css";

const featured = moments.find((item) => item.featured);


function HeroMedia({ fits, media, player, status, direct, onRetry, attempt }) {
  const showPortrait = !fits || status === "offline";
  const portrait = (
    <img className="channel-portrait" src="/branding/vanilla-portrait.webp"
      alt="" width="680" height="680" fetchPriority="high" />
  );
  return (
    <figure className="hero-media" data-status={status}>
      <figcaption className="channel-strip">
        <span className="station-name"><Radio size={18} aria-hidden="true"/>VanillaBeamsTV</span>
        <span className="station-status" aria-live="polite">
          {status === "live" ? "Live now" : status === "offline" ? "Offline" : "Twitch channel"}
        </span>
      </figcaption>
      <div className="channel-screen" ref={media}>
        <div id="vanilla-player" className="hero-stream" ref={player} hidden={showPortrait || direct}/>
        {fits && direct && (
          <iframe key={attempt} className="hero-stream" title="VanillaBeamsTV live Twitch player"
            src={`https://player.twitch.tv/?channel=vanillabeamstv&parent=${encodeURIComponent(location.hostname)}&autoplay=true&muted=true`}
            allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        )}
        {showPortrait && (fits ?
          <button className="portrait-link" type="button" onClick={onRetry}>{portrait}<span>Load Twitch player</span></button> :
          <a className="portrait-link" href={twitch}>{portrait}<span>Watch on Twitch</span></a>)}
      </div>
      <div className="channel-controls">
        <a href={twitch}><Tv size={16} aria-hidden="true"/>{status === "live" ? "Watch live on Twitch" : "Open Twitch"}</a>
        {fits && !showPortrait && <button type="button" onClick={onRetry}>Reload player</button>}
        <a href={twitch + "/videos"}>Twitch replays</a>
      </div>
    </figure>
  );
}


function Cover({ item }) {
  const [failed, setFailed] = useState(false);
  const shapes = {
    clock: <div className="clock-digits">4:00 <small>AM</small></div>,
    cards: <div className="card-pair"><i>♦</i><i>♥</i></div>,
    moon: <MoonStar size={64}/>, beams: <span className="beam-type">nice beams.</span>,
    photo: <Zap size={46}/>, two: <strong>2v8</strong>,
    twins: <MessageCircle size={46}/>, duo: <Sparkles size={46}/>,
    route: <Route size={65}/>, alive: <Heart size={54}/>,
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

function Moment({ item, showMoment, origin }) {
  const primary = item.links[origin] ? origin : Object.keys(item.links)[0];
  return <article className="moment">
    <a className="moment-preview" href={item.links[primary]}
      onClick={event => showMoment(event, item, primary)}>
      <Cover item={item}/>
      <div>
        <p className="moment-meta">{item.game} · {item.format}</p>
        <h3>{item.title}</h3>
      </div>
    </a>
    <div className="moment-links">
      {Object.entries(item.links).map(([name, href]) =>
        <a key={name} href={href} aria-label={`${item.format === "Photo" ? "See" : "Watch"} on ${name} — ${item.title}`}>
          {item.format === "Photo" ? "See on " : "Watch on "}{name}
        </a>)}
      {item.previous && <a href={item.previous}>Start with part 1</a>}
    </div>
  </article>;
}

const socialPicks = moments.filter(item => item.links.TikTok || item.links.Instagram);
const youtubePicks = moments.filter(item => item.links.YouTube && !socialPicks.includes(item));

function WatchShelf({ showMoment, origin }) {
  const [expanded, setExpanded] = useState(false);
  const renderMoment = item => <Moment key={item.id} item={item} origin={origin} showMoment={showMoment}/>;
  return <div className="watch-shelf creator-wrap" id="watch">
    <section aria-labelledby="social-title">
      <div className="shelf-top">
        <h2 id="social-title">TikTok &amp; Instagram<img src="/branding/Pookie VB.png" alt="" width="52" height="52" loading="lazy"/></h2>
        <div className="shelf-links">
          <a href={profiles.TikTok}>More on TikTok</a>
          <a href={profiles.Instagram}>More on Instagram</a>
        </div>
      </div>
      <div className="moment-grid">{socialPicks.slice(0, 3).map(renderMoment)}</div>
      {socialPicks.length > 3 && <>
        <button className="more-posts" type="button" aria-expanded={expanded} aria-controls="more-social"
          onClick={() => setExpanded(!expanded)}>{expanded ? "Show fewer posts" : "More clips & posts"}</button>
        <div className="extra-posts" id="more-social" hidden={!expanded}>
          {expanded && socialPicks.slice(3).map(renderMoment)}
        </div>
      </>}
    </section>

    <section id="clips" className="clip-strip" aria-labelledby="clips-title">
      <img src="/branding/blindfold-cone.webp" width="86" height="86" alt="" loading="lazy"/>
      <div>
        <h2 id="clips-title">Twitch clips</h2>
        <p>Chat, who clipped that?</p>
      </div>
      <div className="shelf-links">
        <a href={twitch + "/clips?filter=clips&range=7d"}>This week’s clips</a>
        <a href={twitch + "/clips?filter=clips&range=all"}>Top clips</a>
        <a href={twitch + "/videos?filter=archives&sort=time"}>Stream replays</a>
      </div>
    </section>

    <section aria-labelledby="youtube-title">
      <div className="shelf-top">
        <h2 id="youtube-title">YouTube</h2>
        <div className="shelf-links"><a href={profiles.YouTube}>Visit the channel</a></div>
      </div>
      <div className="youtube-grid">
        <div className="long-plays">{youtubePicks.filter(item => item.format !== "Short").map(renderMoment)}</div>
        <div className="short-plays">{youtubePicks.filter(item => item.format === "Short").map(renderMoment)}</div>
      </div>
    </section>
  </div>;
}


export default function HomePage() {
  const media = useRef(null);
  const player = useRef(null);
  const [fits, setFits] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const container = media.current;
    const measure = () => setFits(container.getBoundingClientRect().width >= 400);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);
  const status = useStreamStatus(player, fits && attempt === 0);
  const direct = attempt > 0 || status === "fallback";
  const featuredStream = status === "live";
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

  }
  useEffect(() => {
    if (selection && !viewer.current.open) viewer.current.showModal();
  }, [selection]);
  const featurePlatform = featured.links[origin] ? origin : Object.keys(featured.links)[0];
  return <main className="creator-home">
    <section className="welcome" aria-labelledby="welcome-title"><div className="creator-wrap welcome-grid">
      <div className="welcome-copy">
        <h1 id="welcome-title">Hey, I'm <br/><em>Vanilla</em></h1>
        <p>Usually trying to get us both out in Dead by Daylight. Sometimes losing it with my duo in Marvel Rivals.</p>
        <div className="welcome-actions">
          {featuredStream ? <a className="action outline" href="#clips">Browse clips</a> :
            <a className="action solid" href={featured.links[featurePlatform]} onClick={(event) => showMoment(event, featured, featurePlatform)}><Play size={16} fill="currentColor"/>{featured.buttonLabel ?? featured.title}</a>}
        </div>
      </div>
      <HeroMedia fits={fits} media={media} player={player} status={status} direct={direct} attempt={attempt} onRetry={() => setAttempt(value => value + 1)}/>
    </div></section>
    <WatchShelf showMoment={showMoment} origin={origin}/>
    <dialog ref={viewer} className={`moment-dialog ${selection?.platform === "YouTube" && selection.item.format !== "Short" ? "wide-player" : ""}`} aria-labelledby="moment-viewer-title"
      onClose={event => { if (!event.currentTarget.open) setSelection(null); }}>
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
