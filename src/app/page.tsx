import Hero from "@/components/sections/Hero";
import Worlds from "@/components/sections/Worlds";
import Kingdoms from "@/components/sections/Kingdoms";
import Lore from "@/components/sections/Lore";
import Creator from "@/components/sections/Creator";
import Events from "@/components/sections/Events";
import Join from "@/components/sections/Join";
import Community from "@/components/sections/Community";
import { Rule } from "@/components/ui/Section";

export default function Home() {
  return (
    <>
      <Hero />
      <Worlds />
      <Kingdoms />
      <Rule />
      <Lore />
      <Rule />
      <Creator />
      <Rule />
      <Events />
      <Rule />
      <Join />
      <Community />
    </>
  );
}
