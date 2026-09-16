import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHero from "@/components/chrome/PageHero";
import Lore from "@/components/sections/Lore";
import { Rule } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Lore & Chronicle",
  description:
    "The story of the Chronos Realm: the Fracture that split one world into three, the rise of the three crowns, and the chapter MIKERO SMP is playing right now.",
  alternates: { canonical: "/lore" },
  openGraph: {
    title: `Lore & Chronicle — ${site.brand}`,
    description:
      "One world, broken into three by a cracked hourglass. Read the chronicle up to the chapter players are writing now.",
    url: "/lore",
  },
};

export default function LorePage() {
  return (
    <>
      <PageHero
        eyebrow="The chronicle"
        title={["The world of", "Chronos Realm."]}
        lede="Every chapter here happened before you arrived. The one at the end has not been written yet — that is the part players are for."
        theme="end"
        ember="void"
      />
      <Rule />
      <Lore />
    </>
  );
}
