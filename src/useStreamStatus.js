import { useEffect, useState } from "react";

// DecAPI's cached public uptime endpoint lets this static site work without a client secret.
// Only a duration is evidence of a live stream. Errors, timeouts and unfamiliar responses stay neutral.
const endpoint = "https://decapi.me/twitch/uptime/vanillabeamstv?offline_msg=offline&precision=1";

export function parseStatus(value) {
  const reply = value.trim();
  if (reply === "offline") return "offline";
  if (/^\d+ (second|minute|hour|day|week|month|year)s?$/i.test(reply)) return "live";
  return "unknown";
}

export function useStreamStatus() {
  const [status, setStatus] = useState("unknown");
  useEffect(() => {
    let active = true;
    let controller;
    async function check() {
      if (document.hidden || controller) return;
      controller = new AbortController();
      const timeout = setTimeout(() => controller?.abort(), 6000);
      try {
        const response = await fetch(endpoint, { signal: controller.signal, credentials: "omit" });
        const next = response.ok ? parseStatus(await response.text()) : "unknown";
        if (active) setStatus(next);
      } catch {
        if (active) setStatus("unknown");
      } finally {
        clearTimeout(timeout);
        controller = undefined;
      }
    }
    check();
    const interval = setInterval(check, 120000);
    document.addEventListener("visibilitychange", check);
    return () => {
      active = false;
      controller?.abort();
      clearInterval(interval);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  return status;
}
