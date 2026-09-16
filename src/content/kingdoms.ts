/**
 * The three ruling dynasties of the Chronos Realm.
 *
 * This is in-world fiction for a scripted SMP — it is the story of the server,
 * presented as such. It contains no factual claims about real players.
 *
 * `holder: null` means the throne is genuinely unclaimed: Season I has not yet
 * crowned a ruler. That is the truth, and it is also the hook.
 */

export type Dimension = "overworld" | "nether" | "end";

export interface Kingdom {
  id: Dimension;
  /** Dynasty name — the ruling power of a dimension. */
  name: string;
  /** The house it belongs to. */
  house: string;
  /** Short label used in navigation and tabs. */
  short: string;
  dimension: string;
  /** The in-world title of the seat. */
  seat: string;
  /** Real occupant, or null while the throne is open. Never invent a name. */
  holder: string | null;
  territory: string;
  sigil: string;
  doctrine: string;
  description: string;
  /** Where this dynasty is strong. Values are lore-scale, not statistics. */
  strengths: { label: string; value: number }[];
  traits: string[];
  vassals: { name: string; role: string }[];
  loreHook: string;
  palette: {
    /** hsl triplets so they can be dropped straight into CSS variables */
    accent: string;
    accentSoft: string;
    glow: string;
    sky: [string, string, string];
    ground: string;
  };
}

export const kingdoms: Kingdom[] = [
  {
    id: "overworld",
    name: "Overworld Kings",
    house: "House of Crown",
    short: "Overworld",
    dimension: "The Overworld",
    seat: "The Verdant Throne",
    holder: null,
    territory: "Highland kingdoms, river holds and the Grand Market",
    sigil: "A crown above open fields",
    doctrine: "Hold the land. Feed the war. Outlast everyone.",
    description:
      "The Crown rules where everything begins — the farms, the roads, the markets and the walls that keep them. Overworld Kings do not win by striking first. They win by owning the ground every other dynasty has to cross, and by making the price of crossing it unbearable.",
    strengths: [
      { label: "Economy", value: 92 },
      { label: "Fortification", value: 84 },
      { label: "Raw Aggression", value: 48 },
      { label: "Mobility", value: 61 },
    ],
    traits: ["Trade routes", "Siege defence", "Alliance politics", "Grand Market control"],
    vassals: [
      { name: "The Ironroot Hold", role: "Border wardens of the northern pass" },
      { name: "The Merchant Guild", role: "Keepers of the Grand Market ledger" },
    ],
    loreHook:
      "The Verdant Throne has stood empty since the realm woke. Every season it stays empty, the vassal houses grow bolder.",
    palette: {
      accent: "44 82% 62%",
      accentSoft: "150 45% 52%",
      glow: "44 90% 58%",
      sky: ["208 62% 16%", "196 48% 30%", "38 72% 62%"],
      ground: "150 30% 12%",
    },
  },
  {
    id: "nether",
    name: "Nether Lords",
    house: "House of Fire",
    short: "Nether",
    dimension: "The Nether",
    seat: "The Ashen Throne",
    holder: null,
    territory: "Fortress spines, basalt deltas and the lava seas",
    sigil: "A blade drawn through flame",
    doctrine: "Take it burning. Hold it burning.",
    description:
      "Fire does not negotiate. The Nether Lords built their power in the one dimension where terrain itself is hostile, and they treat that as an advantage: everything that can be lost here has already been lost once. Their fortresses are staging grounds, not homes.",
    strengths: [
      { label: "Raw Aggression", value: 96 },
      { label: "Mobility", value: 88 },
      { label: "Fortification", value: 66 },
      { label: "Economy", value: 44 },
    ],
    traits: ["Fortress warfare", "Portal strikes", "Blaze economies", "Siege offence"],
    vassals: [
      { name: "The Cinder Wardens", role: "Keepers of the fortress spine" },
      { name: "The Emberborn", role: "Raiders of the basalt deltas" },
    ],
    loreHook:
      "The Nether remembers every soul that enters. The Lords keep the ledger — and they collect.",
    palette: {
      accent: "16 92% 58%",
      accentSoft: "0 78% 55%",
      glow: "22 96% 56%",
      sky: ["6 55% 10%", "14 72% 26%", "28 92% 55%"],
      ground: "8 45% 9%",
    },
  },
  {
    id: "end",
    name: "End Lords",
    house: "House of Void",
    short: "The End",
    dimension: "The End",
    seat: "The Hollow Throne",
    holder: null,
    territory: "Outer islands, void cities and the shattered gates",
    sigil: "An open eye inside a broken ring",
    doctrine: "Let them build. Take it at the end.",
    description:
      "The Void plays a longer game than anyone else is willing to play. End Lords rarely hold territory in the way the other dynasties understand it — they hold access: the gateways, the shortcuts, the routes between worlds. Whoever controls the gates decides who arrives, and when.",
    strengths: [
      { label: "Mobility", value: 97 },
      { label: "Raw Aggression", value: 71 },
      { label: "Economy", value: 63 },
      { label: "Fortification", value: 58 },
    ],
    traits: ["Gateway control", "Ambush doctrine", "Elytra warfare", "Void architecture"],
    vassals: [
      { name: "The Gatewrights", role: "Cartographers of the shattered gates" },
      { name: "The Silent Choir", role: "Watchers of the outer islands" },
    ],
    loreHook:
      "There are more gates in the End than the Gatewrights have ever admitted to mapping.",
    palette: {
      accent: "270 82% 68%",
      accentSoft: "188 82% 60%",
      glow: "272 90% 65%",
      sky: ["265 55% 8%", "272 58% 22%", "285 72% 52%"],
      ground: "268 40% 8%",
    },
  },
];

export const kingdomById = Object.fromEntries(
  kingdoms.map((k) => [k.id, k]),
) as Record<Dimension, Kingdom>;
