/**
 * The story of the Chronos Realm — the world MIKERO SMP is played inside.
 * In-world fiction. Keep it short, keep it hooky, never dump walls of text.
 */

export interface LoreChapter {
  id: string;
  /** e.g. "I" */
  numeral: string;
  era: string;
  title: string;
  summary: string;
  detail: string;
  dimension: "overworld" | "nether" | "end" | "all";
  status: "past" | "present" | "next";
}

export const loreChapters: LoreChapter[] = [
  {
    id: "the-fracture",
    numeral: "I",
    era: "Before the Count",
    title: "The Fracture",
    summary: "One world broke into three, and time stopped agreeing with itself.",
    detail:
      "There was no Overworld, no Nether, no End — only the Realm, and the hourglass that measured it. When the glass cracked, the sand did not stop falling. It split. Three streams, three worlds, three different speeds of time. What was one kingdom woke as three strangers.",
    dimension: "all",
    status: "past",
  },
  {
    id: "the-three-crowns",
    numeral: "II",
    era: "The Long Silence",
    title: "The Three Crowns",
    summary: "Each shard grew a ruler. None of them agreed to share.",
    detail:
      "The Crown took the fields. Fire took the fortresses. The Void took the gates. For a long age none of them could reach each other, and each believed itself the last kingdom standing. That belief is still the most dangerous thing in the Realm.",
    dimension: "all",
    status: "past",
  },
  {
    id: "the-gates-reopen",
    numeral: "III",
    era: "The Reopening",
    title: "The Gates Reopen",
    summary: "The portals lit again — and every dynasty found out it was not alone.",
    detail:
      "The Gatewrights say they simply found the doors. The Cinder Wardens say the doors were forced. What is agreed: the moment the gates lit, the three dynasties stopped being three separate stories and became one war with three fronts.",
    dimension: "end",
    status: "past",
  },
  {
    id: "season-one",
    numeral: "IV",
    era: "Season I — now",
    title: "The Thrones Stand Empty",
    summary:
      "Three seats. No rulers. The first players to arrive decide who the Realm remembers.",
    detail:
      "This is where the server actually is. No dynasty has crowned a ruler. Every throne is open, every alliance is unwritten, and the chronicle has blank pages at the front. Players joining now are not joining someone else's story — they are the reason there is one.",
    dimension: "all",
    status: "present",
  },
  {
    id: "throne-trials",
    numeral: "V",
    era: "Next",
    title: "The Throne Trials",
    summary: "The first crowns get claimed in open challenge. Anyone may declare.",
    detail:
      "A Throne Trial is a declared, scheduled contest for a dynasty's seat. Declarations are made in Discord ahead of time, the challenge is fought in-world, and the result is written into the chronicle permanently — including the losses.",
    dimension: "all",
    status: "next",
  },
];

/** Short, punchy world facts used on the lore rail. */
export const loreFacts = [
  { label: "Dimensions", value: "3", note: "Overworld · Nether · End" },
  { label: "Ruling dynasties", value: "3", note: "Crown · Fire · Void" },
  { label: "Thrones claimed", value: "0", note: "Season I is wide open" },
  { label: "Chapter", value: "IV", note: "The Thrones Stand Empty" },
];

export const worldIntro = {
  eyebrow: "The World of MIKERO SMP",
  title: "Chronos Realm",
  lede:
    "One world, broken into three by a cracked hourglass. Every dimension keeps its own time, its own dynasty and its own idea of who should be holding the throne.",
};
