import About from "@/components/About";
import Hero from "@/components/Hero";
import SkillSet from "@/components/SkillSet";
import Timeline from "@/components/Timeline";

import { aboutContent, heroContent } from "@/constants";

export default function Home() {
  return (
    <main>
      <Hero {...heroContent} />
      <About {...aboutContent} />
      <Timeline />
      <SkillSet />
    </main>
  );
}