/**
 * Season events.
 *
 * `date` may be null when a date has not been announced — the UI renders
 * "Date to be announced" rather than inventing a countdown.
 * Update dates here; the countdown and status derive from them automatically.
 */

export type EventStatus = "scheduled" | "announced" | "recurring";

export interface RealmEvent {
  id: string;
  title: string;
  kicker: string;
  dimension: "overworld" | "nether" | "end" | "all";
  /** ISO 8601 with offset, or null if unannounced. */
  date: string | null;
  /** Human-readable cadence when there is no single date. */
  cadence?: string;
  status: EventStatus;
  summary: string;
  rewards: string[];
  howToEnter: string;
}

export const events: RealmEvent[] = [
  {
    id: "throne-trials",
    title: "The Throne Trials",
    kicker: "Season I · Opening contest",
    dimension: "all",
    date: null,
    cadence: "Announced in Discord — first trial opens Season I",
    status: "announced",
    summary:
      "An open, declared challenge for a dynasty's empty seat. Combatants declare ahead of time, the fight happens in-world, and the outcome is written into the chronicle permanently.",
    rewards: [
      "The seat itself — you rule the dynasty",
      "A permanent entry in the realm chronicle",
      "Naming rights over one territory",
    ],
    howToEnter: "Declare in the Throne Trials channel before the cut-off.",
  },
  {
    id: "grand-market",
    title: "The Grand Market",
    kicker: "Overworld · Economy",
    dimension: "overworld",
    date: null,
    cadence: "Opens on a set day each season week",
    status: "recurring",
    summary:
      "The gates of the Grand Market open, players trade goods, forge alliances and set the Overworld economy for the rest of the season. The single best day to arrive with nothing and leave with leverage.",
    rewards: [
      "Trade-route access",
      "Merchant Guild standing",
      "First refusal on rare stock",
    ],
    howToEnter: "Just turn up. Bring something worth selling.",
  },
  {
    id: "nether-siege",
    title: "Nether Siege — Fortress Wars",
    kicker: "Nether · Warfare",
    dimension: "nether",
    date: null,
    cadence: "Declared between factions, scheduled in Discord",
    status: "announced",
    summary:
      "Factions assault the fortress spine. The winning faction claims territorial rights over the routes it takes — and keeps them until somebody takes them back.",
    rewards: [
      "Territorial rights over the contested routes",
      "Fortress spawn control",
      "War-chest spoils",
    ],
    howToEnter: "Fight for a faction, or declare one of your own.",
  },
  {
    id: "gate-run",
    title: "The Gate Run",
    kicker: "The End · Expedition",
    dimension: "end",
    date: null,
    cadence: "Run when the Gatewrights open a new gate",
    status: "announced",
    summary:
      "A mapped expedition past the edge of the world to a gate nobody has claimed yet. Survive the crossing, plant a marker, and the route is yours to name.",
    rewards: ["Naming rights over the gate", "First-crossing record", "Outer-island claim"],
    howToEnter: "Watch announcements — gate runs are called with little warning.",
  },
];
