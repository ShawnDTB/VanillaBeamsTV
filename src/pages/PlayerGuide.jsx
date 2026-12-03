import { useState } from "react";
import { Link } from "react-router-dom";
import { discord } from "../creatorContent";
import {
  BookOpen,
  Home,
  MapPinned,
  MessageSquareText,
  ShieldCheck,
  Users,
  HeartHandshake,
  Crown,
  Sparkles,
  Gamepad2,
  Mic,
  Link as LinkIcon,
  Compass,
  Hammer,
  ChevronDown,
  Copy,
  Check,
  Shovel,
} from "lucide-react";

import "./PlayerGuide.css";

const starterSteps = [
  {
    icon: Gamepad2,
    title: "Find spawn",
    text: "Use spawn as a meeting spot or head back there when you lose your bearings.",
    commands: ["/spawn"],
  },
  {
    icon: LinkIcon,
    title: "Link your accounts",
    text: "Link your Twitch, Discord, and Minecraft identity across the community.",
    commands: ["/discord", "/discord link", "/linkaccount"],
  },
  {
    icon: MapPinned,
    title: "Claim your land",
    text: "Use a golden shovel with GriefPrevention to protect your base, builds, chests, animals, farms, and storage.",
    commands: [
      "Golden shovel",
      "/claimslist",
      "/trust <player>",
      "/untrust <player>",
    ],
  },
  {
    icon: Home,
    title: "Set your home",
    text: "Homes make it easier to return to your base. Supporter tiers unlock more homes.",
    commands: ["/sethome", "/home", "/delhome"],
  },
  {
    icon: Users,
    title: "Play with friends",
    text: "Teleport requests let players meet up without giving everyone direct teleport powers.",
    commands: ["/tpa <player>", "/tpahere <player>", "/tpaccept", "/tpdeny"],
  },
  {
    icon: Mic,
    title: "Use voice and Discord",
    text: "Meet up in voice chat or find the community Discord from in-game chat.",
    commands: ["/voicechat", "/discord"],
  },
];

const supporterGuides = [
  {
    name: "Vanilla",
    icon: BookOpen,
    label: "Default Player",
    description:
      "Vanilla is the normal survival experience. You can claim land, set a home, teleport to friends through requests, link Discord, and play the server as intended.",
    commands: [
      "/spawn",
      "/sethome",
      "/home",
      "/tpa <player>",
      "Golden shovel",
      "/claimslist",
      "/trust <player>",
      "/discord",
      "/voicechat",
    ],
    notes: [
      "Includes 1 home.",
      "Includes 1,000 starting claim blocks.",
      "Built for the normal survival experience.",
    ],
  },
  {
    name: "Subby",
    icon: HeartHandshake,
    label: "Twitch Tier 1",
    description:
      "Subby is a Tier 1 Twitch subscription rank. It gives small quality-of-life perks and community recognition without changing survival balance.",
    commands: ["Everything from Vanilla", "/hat", "/back", "/nick"],
    notes: [
      "2 total homes.",
      "+1,000 bonus claim blocks.",
      "Subby Discord role and Minecraft rank.",
      "Small cosmetic and convenience perks.",
    ],
  },
  {
    name: "GOAT",
    icon: Crown,
    label: "Twitch Tier 2",
    description:
      "GOAT is a Tier 2 Twitch subscription rank. It adds more flexibility for supporters who want stronger convenience while keeping the server fair.",
    commands: ["Everything from Subby", "/workbench", "/near"],
    notes: [
      "3 total homes.",
      "+2,500 bonus claim blocks.",
      "GOAT Discord role and Minecraft rank.",
      "Better convenience than Subby.",
    ],
  },
  {
    name: "Beam Boss",
    icon: Sparkles,
    label: "Twitch Tier 3",
    description:
      "Beam Boss is a Tier 3 Twitch subscription rank. It is the highest level of support with the strongest fair convenience perks.",
    commands: ["Everything from GOAT", "/enderchest"],
    notes: [
      "5 total homes.",
      "+5,000 bonus claim blocks.",
      "Beam Boss Discord role and Minecraft rank.",
      "Highest supporter convenience and identity.",
    ],
  },
];

const claimBlockBonuses = [
  {
    rank: "Vanilla",
    amount: "1,000 starting claim blocks",
  },
  {
    rank: "Subby",
    amount: "1,000 starting + 1,000 bonus",
  },
  {
    rank: "GOAT",
    amount: "1,000 starting + 2,500 bonus",
  },
  {
    rank: "Beam Boss",
    amount: "1,000 starting + 5,000 bonus",
  },
];

const communityRoles = [
  {
    name: "Streamer",
    icon: Compass,
    label: "Trusted Creator Role",
    description:
      "Streamer is a trusted creator role used for content, stream-safe moments, community events, and smoother live gameplay. It is not a normal paid rank.",
    notes: [
      "Represents trusted creators and live content moments.",
      "May receive extra convenience for stream flow and event support.",
      "Can receive higher claim flexibility for stream builds or community projects.",
      "Elevated access is monitored and used only for content or community needs.",
    ],
  },
  {
    name: "Mod",
    icon: ShieldCheck,
    label: "Community Staff",
    description:
      "Mods help support players, respond to issues, and enforce the rules.",
    notes: [
      "Helps players with basic questions, issues, and community concerns.",
      "Supports fair play, rule enforcement, and conflict resolution.",
      "Can assist with griefing concerns, disruptive behavior, and player reports.",
      "Staff access is used only for moderation and community safety.",
    ],
  },
  {
    name: "Admin",
    icon: Hammer,
    label: "Server Leadership",
    description: "Admins help manage the server at the highest level.",
    notes: [
      "Oversees server systems, staff coordination, and larger player issues.",
      "Supports events, protected areas, claims, ranks, and community operations.",
      "Helps maintain integrations like Discord, Bedrock crossplay, maps, and permissions.",
      "Administrative access is used for server management, not personal gameplay advantage.",
    ],
  },
];

const importantRules = [
  "Supporter ranks are quality-of-life and cosmetic focused.",
  "Supporter ranks do not include fly, god mode, creative, free items, WorldEdit, or staff commands.",
  "Claims use GriefPrevention claim blocks and are created with a golden shovel.",
  "Players can earn more claim blocks naturally by playing.",
  "If something does not sync correctly, ask staff for help with account linking.",
];

function CommandPill({ children }) {
  return <code className="vg-command-pill">{children}</code>;
}

function MiniCommandList({ commands }) {
  if (!commands.length) return null;

  return (
    <div className="vg-command-pill-list">
      {commands.map((command) => (
        <CommandPill key={command}>{command}</CommandPill>
      ))}
    </div>
  );
}

function RoleCard({ role }) {
  const Icon = role.icon;
  return (
    <details className="vg-role">
      <summary>
        <Icon size={21} aria-hidden="true" />
        <span><strong>{role.name}</strong><small>{role.label}</small></span>
        <ChevronDown className="vg-chevron" size={18} aria-hidden="true" />
      </summary>
      <div className="vg-role-body">
        <p>{role.description}</p>
        <ul>{role.notes.map(note => <li key={note}>{note}</li>)}</ul>
        {role.commands && <MiniCommandList commands={role.commands} />}
      </div>
    </details>
  );
}

const serverAddress = "play.vanillabeams.tv";

function ServerAddress() {
  const [feedback, setFeedback] = useState("");
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(serverAddress);
      setFeedback("Address copied");
    } catch {
      setFeedback("Select the address above to copy it manually.");
    }
  }

  return <div className="vg-server">
    <h2><Gamepad2 size={19} aria-hidden="true" /> Join the server</h2>
    <div className="vg-server-body">
      <code>{serverAddress}</code>
      <p>Java &amp; Bedrock · Bedrock port <strong>19132</strong></p>
      <button className="btn btn-primary" onClick={copyAddress}>
        {feedback === "Address copied" ? <Check size={16} /> : <Copy size={16} />} Copy address
      </button>
      <span className="vg-feedback" role="status">{feedback}</span>
    </div>
  </div>;
}

export default function PlayerGuidePage() {
  return (
    <main className="vg-guide">
      <header className="vg-hero"><div className="vg-wrap vg-hero-grid">
        <div>
          <h1>Vanilla’s <em>Minecraft SMP.</em></h1>
          <p>Grab a spot, build a base, and bring a friend. Here’s how to get settled on Vanilla’s survival server.</p>
          <div className="vg-links">
            <a href="https://vanillabeams.tv/map"><MapPinned size={17} /> World map</a>
            <a href={discord}><MessageSquareText size={17} /> Join Discord</a>
          </div>
        </div>
        <ServerAddress />
      </div></header>
      <div className="vg-wrap">
        <nav aria-label="Player guide sections" className="vg-index">
          <Link to="#start">Quick start</Link><Link to="#claims">Land claims</Link>
          <Link to="#ranks">Ranks</Link><Link to="#staff">Community roles</Link>
        </nav>
        <section className="vg-section" aria-labelledby="start">
          <h2 id="start">Your first session</h2>
          <div className="vg-start-grid">
            {starterSteps.map(step => <article className="vg-step" key={step.title}>
              <h3><step.icon size={19} aria-hidden="true" />{step.title}</h3>
              <p>{step.text}</p><MiniCommandList commands={step.commands} />
            </article>)}
          </div>
        </section>
        <section className="vg-section" aria-labelledby="claims">
          <h2 id="claims">Protect your builds</h2>
          <div className="vg-claim-layout">
            <div className="vg-claim-instructions">
              <h3><Shovel size={19} />Mark your corners</h3>
              <p>Hold a golden shovel and select two opposite corners around your build. Check your claims with <code>/claimslist</code>. To give up the claim you’re standing in, use <code>/abandonclaim</code>.</p>
              <h3><Users size={19} />Let friends in</h3>
              <p>Give a friend build access with <code>/trust &lt;player&gt;</code>, or give them a narrower permission for containers or doors.</p>
              <MiniCommandList commands={["/containertrust <player>", "/accesstrust <player>", "/untrust <player>", "/trustlist"]} />
            </div>
            <div className="vg-allowance"><h3>Claim blocks by rank</h3>
              <dl>{claimBlockBonuses.map(({ rank, amount }) => <div key={rank}><dt>{rank}</dt><dd>{amount}</dd></div>)}</dl>
              <p>You also earn blocks by playing.</p>
            </div>
          </div>
        </section>
        <section className="vg-section" aria-labelledby="ranks">
          <div className="vg-section-head"><h2 id="ranks">Player ranks</h2><Link to="/perks">Compare all perks</Link></div>
          <div className="vg-roles">{supporterGuides.map(role => <RoleCard key={role.name} role={role} />)}</div>
        </section>
        <section className="vg-section" aria-labelledby="staff">
          <h2 id="staff">Community roles</h2>
          <div className="vg-roles">{communityRoles.map(role => <RoleCard key={role.name} role={role} />)}</div>
          <details className="vg-rules"><summary>Fair play &amp; account linking</summary>
            <ul>{importantRules.map(rule => <li key={rule}>{rule}</li>)}</ul>
          </details>
        </section>
      </div>
    </main>
  );
}
