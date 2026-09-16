/**
 * MIKERO SMP — single source of truth for brand, links and server facts.
 *
 * Everything a non-developer might need to change lives here. No component
 * should hardcode a URL, an IP or a claim about the community.
 *
 * TRUTH RULE: this file must only contain facts that are verifiable.
 * Never add invented player counts, awards, partners or reviews.
 */

export const site = {
  /** Primary brand. The world/universe is "Chronos Realm" — the brand is MIKERO SMP. */
  brand: "MIKERO SMP",
  brandShort: "MIKERO",
  universe: "Chronos Realm",

  /** Official tagline, taken verbatim from the MIKERO YouTube channel. */
  tagline: "Three Dimensions. One Throne. Endless Legends.",

  heroLine:
    "A cinematic Minecraft SMP where kingdoms rise, alliances collapse, and every player becomes part of the story.",

  description:
    "MIKERO SMP is a cinematic, scripted Minecraft SMP set in the Chronos Realm — three dimensions, three dynasties and one contested throne. Kingdoms, lore, PvP, events and a player-written history.",

  /** Canonical origin. Overridden at build time by NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mikero-smp.vercel.app",

  locale: "en_US",

  /**
   * Minecraft server. `host`/`port` are checked live by /api/server-status —
   * the site never asserts the server is online, it asks.
   */
  server: {
    host: "mc-in1.rupeecloud.in",
    port: 25613,
    get address() {
      return `${this.host}:${this.port}`;
    },
    edition: "Java Edition",
    version: "1.20+",
    bedrock: false,
  },

  /**
   * Community links.
   *
   * ⚠️ discord.invite is the single most important conversion link on the site.
   *
   * It points at guild 1549204372355813549 ("Mikero SMP"). That ID is the
   * check that matters: a similarly named server, 1508788267561255052, is not
   * ours, and an invite code alone does not tell you which one you have.
   * Resolve any new code before shipping it:
   *
   *   curl "https://discord.com/api/v10/invites/<code>?with_counts=true"
   *
   * ⚠️ The code below EXPIRES 2026-10-14. The invite it replaced had already
   * expired, which is what took the whole funnel down. Set
   * NEXT_PUBLIC_DISCORD_INVITE to a permanent (never-expiring, unlimited-use)
   * invite from Server Settings → Invites, so this stops being a deadline.
   */
  discord: {
    invite:
      process.env.NEXT_PUBLIC_DISCORD_INVITE ?? "https://discord.gg/wASrfEz2z",
    /** The only guild this site may ever point at. */
    guildId: "1549204372355813549",
    /** Channels referenced in copy. Keep in sync with the actual server. */
    channels: {
      referrals: "#referrals",
      throneTrials: "#throne-trials",
      applications: "#applications",
      announcements: "#announcements",
    },
  },

  youtube: {
    handle: "@MIKERO12",
    url: "https://www.youtube.com/@MIKERO12",
    channelId: "UCSzmUkpcRHMkIz8Yep9Pmrg",
    subscribeUrl:
      "https://www.youtube.com/@MIKERO12?sub_confirmation=1",
    /** Verbatim from the channel's About section. */
    about:
      "Mikero SMP is a cinematic Minecraft series filled with kingdoms, legendary weapons, powerful bosses, alliances, betrayals, wars, and evolving storylines. Watch Nether Lords, End Lords, and Overworld Kings fight for control of the realms while players create their own legends.",
  },

  nav: [
    { label: "World", href: "/#world" },
    { label: "Kingdoms", href: "/kingdoms" },
    { label: "Lore", href: "/lore" },
    { label: "Videos", href: "/#creator" },
    { label: "Events", href: "/events" },
    { label: "Apply", href: "/apply" },
  ] as const,

  footerNav: [
    {
      title: "The Realm",
      links: [
        { label: "The World", href: "/#world" },
        { label: "Kingdoms", href: "/kingdoms" },
        { label: "Lore & Timeline", href: "/lore" },
        { label: "Events", href: "/events" },
      ],
    },
    {
      title: "Join",
      links: [
        { label: "Apply to the SMP", href: "/apply" },
        { label: "Rules & Code", href: "/rules" },
        { label: "How to Connect", href: "/apply#connect" },
        { label: "Referrals", href: "/apply#referrals" },
      ],
    },
    {
      title: "Creator",
      links: [
        { label: "MIKERO on YouTube", href: "https://www.youtube.com/@MIKERO12", external: true },
        { label: "Creator Kit", href: "/creators" },
        { label: "Advertise", href: "/advertise" },
      ],
    },
  ],

  legal: {
    disclaimer:
      "MIKERO SMP is a community project. Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.",
  },
} as const;

export type Site = typeof site;
