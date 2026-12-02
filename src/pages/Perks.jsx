import {
  Heart,
  Crown,
  Sparkles,
  Check,
  Link as LinkIcon,
  Play,
  MessageSquareText,
  Home,
  MapPinned,
  ShieldCheck,
  Gem,
  Compass,
  Gift,
  BadgeCheck,
  SmilePlus,
} from "lucide-react";

import "./Perks.css";

const perkTiers = [
  {
    name: "Subby",
    tier: "Twitch Tier 1",
    icon: Heart,
    perks: [
      "Subby Discord role",
      "Subby Minecraft rank",
      "Supporter chat/tab prefix",
      "2 total homes",
      "+1,000 bonus claim blocks",
      "/hat access",
      "Minor cosmetic perks",
      "Slightly improved teleport cooldown",
    ],
  },
  {
    name: "GOAT",
    tier: "Twitch Tier 2",
    icon: Crown,
    perks: [
      "Everything from Subby",
      "GOAT Discord role",
      "GOAT Minecraft rank",
      "GOAT chat/tab prefix",
      "3 total homes",
      "+2,500 bonus claim blocks",
      "/workbench access",
      "/near access",
      "Better teleport cooldown",
      "More cosmetic identity",
    ],
  },
  {
    name: "Beam Boss",
    tier: "Twitch Tier 3",
    icon: Sparkles,
    perks: [
      "Everything from Subby and GOAT",
      "Beam Boss Discord role",
      "Beam Boss Minecraft rank",
      "Beam Boss chat/tab prefix",
      "5 total homes",
      "+5,000 bonus claim blocks",
      "/enderchest access",
      "Best supporter teleport cooldown",
      "Best supporter cosmetic identity",
      "Full supporter recognition across Discord and Minecraft",
    ],
  },
];

const rankComparison = [
  {
    rank: "Vanilla",
    homes: "1",
    claims: "1,000 starting blocks",
    travel: "Normal /tpa",
    cosmetics: "Default",
    utility: "Core survival",
  },
  {
    rank: "Subby",
    homes: "2",
    claims: "1,000 starting + 1,000 bonus",
    travel: "Slight cooldown improvement",
    cosmetics: "Prefix, /hat, minor cosmetics",
    utility: "Supporter identity",
  },
  {
    rank: "GOAT",
    homes: "3",
    claims: "1,000 starting + 2,500 bonus",
    travel: "Better cooldown",
    cosmetics: "Better prefix and cosmetics",
    utility: "/workbench and /near",
  },
  {
    rank: "Beam Boss",
    homes: "5",
    claims: "1,000 starting + 5,000 bonus",
    travel: "Best supporter cooldown",
    cosmetics: "Best supporter identity",
    utility: "/enderchest",
  },
];

const linkingSteps = [
  "Subscribe on Twitch using the account you want connected.",
  "Join the Discord server and make sure your Twitch account is linked to Discord.",
  "Use /discord link to connect your Minecraft account to Discord.",
  "Once everything syncs, your Discord role and Minecraft rank should match your Twitch tier.",
];

const perkHighlights = [
  {
    icon: ShieldCheck,
    title: "Fair survival-first perks",
    text: "Supporter ranks are built around quality-of-life, cosmetics, claims, homes, and community identity instead of pay-to-win power.",
  },
  {
    icon: MapPinned,
    title: "GriefPrevention claim blocks",
    text: "Every player starts with a fair base amount of claim blocks. Supporter ranks receive bonus claim blocks on top of that.",
  },
  {
    icon: Home,
    title: "More homes by tier",
    text: "Homes scale in a simple way: Vanilla gets 1, Subby gets 2, GOAT gets 3, and Beam Boss gets 5.",
  },
  {
    icon: Compass,
    title: "Better convenience",
    text: "GOAT and Beam Boss unlock stronger utility commands like /workbench, /near, and /enderchest while keeping survival intact.",
  },
];

const notIncluded = [
  "/fly",
  "/god",
  "/heal",
  "/feed",
  "/repair",
  "/give",
  "/gamemode",
  "/enchant",
  "/invsee",
  "/vanish",
  "/worldedit",
  "Staff commands",
];

const platformRewards = [
  {
    icon: Gift,
    title: "Twitch subscriber perks",
    text: "Your Twitch sub tier supports the stream directly and can unlock subscriber benefits like Twitch chat recognition, subscriber-only emotes, sub badges, and tier-based community rewards.",
  },
  {
    icon: BadgeCheck,
    title: "Discord recognition",
    text: "Once your Twitch account is linked to Discord, your supporter tier can appear as a Discord role so the community knows you are helping support the stream.",
  },
  {
    icon: Sparkles,
    title: "Minecraft recognition",
    text: "Your Minecraft rank can match your supporter tier, giving you a visible role, fair in-game perks, homes, claim blocks, and supporter identity on the SMP.",
  },
  {
    icon: SmilePlus,
    title: "Emotes and community identity",
    text: "Higher Twitch tiers can unlock more emotes and stronger supporter recognition across Twitch and Discord, while Minecraft perks stay quality-of-life focused.",
  },
];

export default function PerksPage() {
  return (
    <main className="page-main">
      <div className="page-content">
        <section className="perks-page">
          <section className="perks-hero-section">
            <div className="guide-block perks-hero-card">
              <div className="section-label">VanillaBeamsTV SMP</div>
              <h1>Ranks & Perks</h1>
              <p>
                Supporter ranks are designed to reward Twitch support with fair
                quality-of-life perks, better identity, and more convenience
                without selling power or breaking the survival experience.
              </p>

              <div className="hero-actions centered-actions">
                <a
                  className="btn btn-primary"
                  href="https://twitch.tv/vanillabeamstv"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Play size={16} />
                  Subscribe on Twitch
                </a>

                <a
                  className="btn btn-secondary"
                  href="https://discord.gg/2DxZzVW3yj"
                  target="_blank"
                  rel="noreferrer"
                >
                  <LinkIcon size={16} />
                  Join Discord
                </a>
              </div>
            </div>
          </section>

          <section className="perks-tiers-section">
            <div className="perks-tier-grid">
              {perkTiers.map((tier) => {
                const Icon = tier.icon;

                return (
                  <div key={tier.name} className="guide-block perk-tier-card">
                    <div className="perk-tier-top">
                      <div className="perk-tier-icon">
                        <Icon size={20} />
                      </div>

                      <div className="perk-tier-heading">
                        <div className="perk-tier-name">{tier.name}</div>
                        <div className="perk-tier-subtitle">{tier.tier}</div>
                      </div>
                    </div>

                    <div className="perks-mapping-row">
                      <div className="perks-mapping-box">
                        <span>Discord Role</span>
                      </div>
                      <div className="perks-mapping-box">
                        <span>Minecraft Rank</span>
                      </div>
                    </div>

                    <div className="perk-list perk-list-tight">
                      {tier.perks.map((perk) => (
                        <div key={perk} className="perk-list-item">
                          <Check size={15} />
                          <span>{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="perks-linking-section">
            <div className="perks-linking-grid">
              <div className="guide-block info-card">
                <div className="section-label">How Linking Works</div>
                <h2>Connect everything once</h2>

                <div className="perks-linking-steps">
                  {linkingSteps.map((step, index) => (
                    <div key={step} className="perks-linking-step-item">
                      <div className="perks-linking-step-number">
                        {index + 1}
                      </div>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="guide-block info-card">
                <div className="section-label">Why These Perks Work</div>

                <div className="perks-benefit-stack">
                  {perkHighlights.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.title} className="benefit-item">
                        <div className="benefit-icon">
                          <Icon size={18} />
                        </div>

                        <div className="benefit-copy">
                          <strong>{item.title}</strong>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section className="perks-tiers-section">
            <div className="guide-block info-card">
              <div className="perks-rank-table-wrap" role="region" aria-label="Compare Minecraft ranks" tabIndex={0}>
                <table className="perks-rank-table" aria-label="Minecraft rank perks">
                  <thead>
                    <tr>
                      {[
                        "Rank",
                        "Homes",
                        "Claim Blocks",
                        "Travel",
                        "Cosmetics",
                        "Utility",
                      ].map((heading) => (
                        <th key={heading}>{heading}</th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {rankComparison.map((row) => (
                      <tr key={row.rank}>
                        <td className="perks-table-first">{row.rank}</td>
                        <td>{row.homes}</td>
                        <td>{row.claims}</td>
                        <td>{row.travel}</td>
                        <td>{row.cosmetics}</td>
                        <td className="perks-table-last">{row.utility}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="perks-linking-section">
            <div className="perks-linking-grid">
              <div className="guide-block info-card">
                <div className="section-label">Fair Play Promise</div>
                <h2>No pay-to-win power</h2>

                <p className="perks-section-copy">
                  Supporter ranks are quality-of-life and cosmetic focused. They
                  reward support without selling power, free items, creative
                  tools, or staff control.
                </p>

                <div className="perk-list perks-not-included-list">
                  {notIncluded.map((item) => (
                    <div key={item} className="perk-list-item">
                      <Gem size={15} />
                      <span>{item} is not included in supporter ranks</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="guide-block info-card">
                <div className="section-label">Community Identity</div>
                <h2>Multi-platform Rewards</h2>

                <p className="perks-section-copy">
                  Link your Twitch, Discord, and Minecraft accounts to redeem
                  rewards across the full VanillaBeamsTV community.
                </p>

                <div className="perks-benefit-stack">
                  {platformRewards.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div key={item.title} className="benefit-item">
                        <div className="benefit-icon">
                          <Icon size={18} />
                        </div>

                        <div className="benefit-copy">
                          <strong>{item.title}</strong>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          <section className="perks-cta-section">
            <div className="guide-block perks-cta-card">
              <div className="section-label">Get Started</div>
              <h2>Subscribe, join Discord, and link up</h2>

              <p>
                Once you sub on Twitch and connect everything, your Discord role
                and Minecraft rank can reflect your supporter tier.
              </p>

              <div className="hero-actions centered-actions">
                <a
                  className="btn btn-primary"
                  href="https://twitch.tv/vanillabeamstv"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Play size={16} />
                  Subscribe on Twitch
                </a>

                <a
                  className="btn btn-secondary"
                  href="https://discord.gg/2DxZzVW3yj"
                  target="_blank"
                  rel="noreferrer"
                >
                  <LinkIcon size={16} />
                  Join Discord
                </a>
              </div>
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}