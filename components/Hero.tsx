
import Link from "next/link";
import { socialLinks } from "@/constants";

interface HeroProps {
    name: string;
    role: string;
    intro: string;
}

export default function Hero({ name, role, intro }: HeroProps) {
    return (
        <section className="container-main relative flex min-h-[calc(100vh-4rem)] flex-col justify-center space-y-4">
            <article className="max-w-4xl space-y-4">
                <h1 className="text-pretitle with-line">
                    {name}
                </h1>

                <h2 className="font-sans text-5xl font-semibold leading-tight text-white md:text-7xl lg:text-8xl">
                    {role}
                </h2>

                <p className="max-w-4xl font-mono text-lg leading-relaxed tracking-wider text-gray-300">
                    {intro}
                </p>
            </article>

            <div className="z-10 w-full py-8 lg:absolute lg:bottom-24 lg:right-10 lg:w-auto lg:py-0">
                <nav
                    aria-label="Social media links"
                    className="flex flex-row flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px] tracking-widest text-gray-400 uppercase lg:flex-col-reverse lg:gap-6 lg:text-[15px] lg:tracking-wider"
                >
                    {socialLinks.map((social) => (
                        <Link
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-200 transition-colors duration-200 hover:text-brand-accent lg:[writing-mode:vertical-lr]"
                        >
                            {social.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </section>
    )
}
