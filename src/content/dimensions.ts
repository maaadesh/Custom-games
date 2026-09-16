/** The three-world tour. Each entry drives one full-bleed cinematic panel. */

import type { Dimension } from "./kingdoms";

export interface WorldPanel {
  id: Dimension;
  index: string;
  name: string;
  kicker: string;
  headline: string;
  body: string;
  /** What a player actually does here. Concrete, not atmospheric filler. */
  activities: { title: string; text: string }[];
  /** The transition that carries you into the next dimension. */
  transition: {
    label: string;
    effect: "fracture" | "collapse" | "settle";
  };
}

export const worldPanels: WorldPanel[] = [
  {
    id: "overworld",
    index: "01",
    name: "Overworld",
    kicker: "Where the kingdom is built",
    headline: "Land is the only thing nobody can respawn.",
    body:
      "Villages, river holds, highland fortresses and the roads between them. The Overworld is the slow half of the war — you build here, you trade here, and you find out here whether the alliance you signed is worth anything.",
    activities: [
      { title: "Claim & build", text: "Found a hold, wall it, and put it somewhere that matters." },
      { title: "The Grand Market", text: "Trade routes, prices and the economy the whole season runs on." },
      { title: "Open-field war", text: "Sieges, border pressure and the politics that start them." },
    ],
    transition: { label: "Dimensional fracture", effect: "fracture" },
  },
  {
    id: "nether",
    index: "02",
    name: "Nether",
    kicker: "Where the war is fought",
    headline: "Everything here is already on fire. Use it.",
    body:
      "Fortress spines over lava seas, basalt deltas, and the fastest travel in the Realm if you are willing to fight for the tunnel. The Nether is where territory changes hands in an evening instead of a month.",
    activities: [
      { title: "Fortress wars", text: "Assault and hold the spine. Winners take the routes." },
      { title: "Portal strikes", text: "One tunnel can put an army on the other side of the map." },
      { title: "Ember economies", text: "Blaze, gold and everything the Overworld can't grow." },
    ],
    transition: { label: "Portal collapse", effect: "collapse" },
  },
  {
    id: "end",
    index: "03",
    name: "The End",
    kicker: "Where the story ends — or turns",
    headline: "Hold the gates and you decide who arrives.",
    body:
      "Void cities on floating stone, outer islands past the edge of the map, and the shattered gates that connect everything to everything. The End is the least populated dimension and the most decisive one.",
    activities: [
      { title: "Gateway control", text: "Own the shortcuts and you own everyone else's timing." },
      { title: "Elytra warfare", text: "Three-dimensional combat with nothing underneath you." },
      { title: "Void architecture", text: "Build where the game barely wants you to build." },
    ],
    transition: { label: "Return", effect: "settle" },
  },
];
