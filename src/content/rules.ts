/** The realm's code. Preserved and tightened from the original rules page. */

export interface RuleGroup {
  id: string;
  title: string;
  intro: string;
  rules: string[];
}

export const ruleGroups: RuleGroup[] = [
  {
    id: "fair-play",
    title: "No hacking, cheating or exploiting",
    intro: "The competition is the whole product. Break it and there is nothing left.",
    rules: [
      "No hacked clients, cheat mods, or unfair advantages of any kind.",
      "No X-ray texture packs, cave finders, or ESP modifications.",
      "No unauthorised scripts, macros, or automated gameplay tools.",
      "No duplication glitches or item exploits — report them to staff instead.",
      "Report bugs and exploits to staff immediately.",
    ],
  },
  {
    id: "respect",
    title: "Respect all players and staff",
    intro: "Rivalry in-world is the point. Cruelty out of it is not.",
    rules: [
      "No harassment, bullying, hate speech, or personal attacks.",
      "No discrimination based on race, religion, gender, nationality, or identity.",
      "No spamming, excessive caps, or flooding chat.",
      "Losing in battle is part of the realm — accept defeat with honour.",
      "Toxic behaviour will result in mutes, kicks, or permanent bans.",
    ],
  },
  {
    id: "conduct",
    title: "No malicious behaviour",
    intro: "Everything outside the game is off the table, permanently.",
    rules: [
      "No doxxing, sharing personal information, or real-world threats.",
      "No malicious links, phishing, or attempts to harm other players outside the game.",
      "No ban evasion via alternate accounts.",
      "No stream-sniping, ghosting, or using out-of-game information for in-game advantage.",
    ],
  },
  {
    id: "world",
    title: "The world itself",
    intro: "Player-driven history only works if the world survives being made.",
    rules: [
      "No griefing protected builds or spawn areas.",
      "No scamming players in trades — all trades are final and binding.",
      "Raiding and war are legal when declared. Random destruction is not.",
      "Builds inside a claimed hold belong to that hold.",
    ],
  },
];

export const rulesFooter =
  "Connecting to the MIKERO SMP server constitutes acceptance of all rules above. Ignorance of the rules is not an excuse. Staff decisions are final.";
