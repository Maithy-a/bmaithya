import { socialItems } from "@/constants";
import HeroSocials from "./HeroSocials";

interface HeroProps {
    name: string;
    role: string;
    intro: string;
}

export default function Hero({
    name,
    role,
    intro,
}: HeroProps) {
    return (
        <section className="container-main relative flex flex-col justify-center min-h-[calc(100vh-4rem)] space-y-4">
            <article className="max-w-4xl space-y-4">
                <h1 className="text-pretitle with-line">
                    {name}
                </h1>

                <h2 className="text-5xl font-semibold font-sans leading-tight text-white md:text-7xl lg:text-8xl">
                    {role}
                </h2>

                <p className="max-w-4xl font-mono tracking-wider leading-relaxed text-gray-300 text-lg">
                    {intro}
                </p>
            </article>

            <div className="w-full py-8 lg:py-0 lg:w-auto lg:absolute lg:right-10 lg:bottom-24 z-10">
                <HeroSocials socials={socialItems} />
            </div>
        </section>
    );
}