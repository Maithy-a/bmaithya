import Hero from "@/components/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import SkillSet from "@/components/SkillSet";
import SelectedProjects from "@/components/SelectedProjects";

import {aboutContent, heroContent} from "@/constants";

export default function Home() {
    return (
        <main>
            <Hero {...heroContent} />
            <About {...aboutContent} />
            <Timeline/>
            <SkillSet/>
            <SelectedProjects/>
        </main>
    );
}