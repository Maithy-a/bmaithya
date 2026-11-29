import { logos, skills } from "@/constants";
import Image from "next/image";

export default function SkillSet() {
    return (
        <section id="skills" className="s-skills relative min-h-screen bg-[#1b1a39]">
            <article className="container-main py-12" >
                <h2 className="text-pretitle text-2xl tracking-wider font-medium">My Skill Sets</h2>

                <div className="mt-12 p-12 shadow-xl backdrop-blur-lg border border-white/10">
                    <p className="font-mono text-xl leading-[1.35] text-white md:text-4xl md:leading-[1.2]">
                        {skills.join(", ")}
                    </p>
                </div>
            </article>

            <div className="pb-16">
                <article id="tools" className="relative container-main py-6 md:py-12 lg:py-1" >
                    <div className="md:col-span-7 space-y-6">
                        <h2 className="text-2xl md:text-3xl font-medium text-white tracking-tight">
                            I Enjoy using tools that help bring ideas to life - whether it&apos;s interfaces being built, APIs being structured, or layouts being designed. My tech stack has been shaped over time by curiosity, consistency, and a drive to create digital experiences that actually matter.
                        </h2>

                        <div className="pt-4">
                            <div className="relative grid grid-cols-3 md:grid-cols-6 p-0.5 bg-border">
                                {logos.map((logo) => (
                                    <div
                                        className="flex items-center justify-center border bg-background p-8 transition-shadow duration-300"
                                        key={logo.alt}
                                    >
                                        <Image
                                            alt={logo.alt}
                                            src={`${process.env.NEXT_LOGO_URL}${logo.src}`}
                                            className="pointer-events-none block h-7 select-none"
                                            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                                            width={500}
                                            height={500}
                                            loading="lazy"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </article>
            </div>

        </section>
    )
}