import Link from "next/link";

interface HeroSocials {
    label: string;
    href: string;
}

interface HeroSocialsProps {
    socials?: HeroSocials[];
}

export default function HeroSocials({ socials }: HeroSocialsProps) {
    return (
        <article className="flex flex-row flex-wrap md:flex-col-reverse items-center justify-center gap-x-3 gap-y-2 md:gap-6 text-[13px] tracking-widest text-gray-400 uppercase md:text-[15px] md:tracking-wider">
            {socials?.map((social, index) => (
                <div key={index} className="flex items-center gap-x-3">
                    <Link
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-accent text-gray-200 transition-colors duration-200 md:[writing-mode:vertical-lr]"
                    >
                        {social.label}
                    </Link>
                </div>
            ))}
        </article>
    );
}