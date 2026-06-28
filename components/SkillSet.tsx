import { skills } from "@/constants";
import Tools from "./Tools";

export default function SkillSet() {
    return (
        <section id="skills" className="s-skills relative min-h-screen">
            <article className="container-main py-12" >
                <h2 className="text-pretitle text-2xl tracking-wider font-medium">My Skill Sets</h2>

                <div className="mt-12 p-12 shadow-xl backdrop-blur-lg border border-white/10 ">
                    <p className="font-mono text-xl leading-[1.35] text-white md:text-4xl md:leading-[1.2]">
                        {skills.join(", ")}
                    </p>
                </div>
            </article>

            <Tools />

        </section>
    )
}