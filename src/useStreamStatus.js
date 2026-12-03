import { useEffect, useState } from "react";

let playerScript;

function loadPlayer() {
  if (window.Twitch?.Player) return Promise.resolve(window.Twitch.Player);
  if (!playerScript) {
    playerScript = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://player.twitch.tv/js/embed/v1.js";
      script.onload = () => resolve(window.Twitch?.Player);
      script.onerror = reject;
      document.head.append(script);
    });
  }
  return playerScript;
}

// Always mount Twitch first. Only the player itself can declare the channel offline.
export function useStreamStatus(containerRef, enabled) {
  const [status, setStatus] = useState("unknown");

  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    let active = true;
    let player;
    let Player;
    const live = () => { if (active) setStatus("live"); };
    const offline = () => { if (active) setStatus("offline"); };
    const fallback = () => {
      if (!active) return;
      active = false;
      container.replaceChildren();
      setStatus("fallback");
    };
    const timeout = setTimeout(fallback, 5000);
    loadPlayer().then(loaded => {
      if (!active) return;
      setStatus("unknown");
      Player = loaded;
      player = new Player(container.id, {
        channel: "vanillabeamstv",
        parent: [window.location.hostname],
        width: "100%",
        height: "100%",
        autoplay: true,
        muted: true,
      });
      const frame = container.querySelector("iframe");
      if (frame) frame.title = "VanillaBeamsTV live Twitch player";
      player.addEventListener(Player.ONLINE, live);
      player.addEventListener(Player.PLAYING, live);
      player.addEventListener(Player.OFFLINE, offline);
      clearTimeout(timeout);
    }).catch(fallback);
    return () => {
      active = false;
      clearTimeout(timeout);
      player?.removeEventListener?.(Player.ONLINE, live);
      player?.removeEventListener?.(Player.PLAYING, live);
      player?.removeEventListener?.(Player.OFFLINE, offline);
      container.replaceChildren();
    };
  }, [containerRef, enabled]);

  return enabled ? status : "unknown";
}
